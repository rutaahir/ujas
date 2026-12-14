import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/siteData';
import {
  filterProducts,
  parseHashRoute,
  searchSite,
  submitApplication,
  toggleCompareSlug,
  validateContactForm,
  validateEnquiryForm,
  validateJobApplicationStep,
} from './appLogic';

test('parseHashRoute resolves core, product, career, legal, and 404 routes', () => {
  assert.equal(parseHashRoute('').page, 'home');
  assert.equal(parseHashRoute('#/home').page, 'home');
  assert.equal(parseHashRoute('#/about').page, 'about');
  assert.equal(parseHashRoute('#/recognition').navSection, 'about');

  const prod = parseHashRoute('#/product/chakki-atta');
  assert.equal(prod.page, 'product');
  assert.equal(prod.slug, 'chakki-atta');
  assert.match(prod.title, /Chakki Fresh Atta/);

  const job = parseHashRoute('#/career/sales-executive');
  assert.equal(job.page, 'job');
  assert.equal(job.slug, 'sales-executive');

  assert.equal(parseHashRoute('#/non-existent-grain').page, 'not-found');
});

test('filterProducts filters by category, channel tag, query, and sort', () => {
  const semolina = filterProducts(PRODUCTS, {
    filter: 'Semolina & Rava',
    query: '',
    sort: 'featured',
  });
  assert.equal(semolina.length, 2);

  const retail = filterProducts(PRODUCTS, {
    filter: 'Retail packs',
    query: 'maida',
    sort: 'featured',
  });
  assert.equal(retail.length, 1);
  assert.equal(retail[0].slug, 'maida-gold');

  const sortedAsc = filterProducts(PRODUCTS, {
    filter: 'All',
    query: '',
    sort: 'name-asc',
  });
  assert.equal(sortedAsc[0].name, 'Atta');
});

test('toggleCompareSlug enforces max 3 items and allows removal', () => {
  const s1 = toggleCompareSlug([], 'chakki-atta');
  const s2 = toggleCompareSlug(s1.next, 'maida-gold');
  const s3 = toggleCompareSlug(s2.next, 'sooji');
  assert.deepEqual(s3.next, ['chakki-atta', 'maida-gold', 'sooji']);
  assert.equal(s3.limitReached, false);

  const s4 = toggleCompareSlug(s3.next, 'rava');
  assert.equal(s4.limitReached, true);
  assert.equal(s4.next.length, 3);

  const removed = toggleCompareSlug(s3.next, 'maida-gold');
  assert.deepEqual(removed.next, ['chakki-atta', 'sooji']);
});

test('searchSite returns matching products, recipes, careers, and pages', () => {
  const soojiMatches = searchSite('sooji');
  assert.ok(soojiMatches.some((m) => m.type === 'Product' && m.path === '#/product/sooji'));
  assert.ok(soojiMatches.some((m) => m.type === 'Recipe'));

  const jobMatches = searchSite('sales');
  assert.ok(jobMatches.some((m) => m.type === 'Career' && m.path === '#/career/sales-executive'));
});

test('form validators reject invalid input and accept valid payloads', () => {
  const badEnquiry = validateEnquiryForm({
    name: '',
    phone: '12',
    email: 'invalid',
    product: '',
    quantity: '',
    message: '',
  });
  assert.ok(badEnquiry.name && badEnquiry.phone && badEnquiry.email && badEnquiry.product);

  const goodContact = validateContactForm({
    firstName: 'Aarav',
    lastName: 'Patel',
    email: 'aarav@example.com',
    phone: '+91 98765 43210',
    message: 'Looking for bulk Sooji supply.',
    notRobot: true,
  });
  assert.equal(Object.keys(goodContact).length, 0);

  const step1Errors = validateJobApplicationStep(1, {
    fullName: '',
    email: 'bad',
    phone: '',
    city: '',
    experience: '',
    currentEmployer: '',
    currentCtc: '',
    expectedCtc: '',
    noticePeriod: '',
    resumeFileName: '',
    resumeFileSize: 0,
    linkedinUrl: '',
    coverNote: '',
    consent: false,
  });
  assert.equal(Object.keys(step1Errors).length, 4);

  const receipt = submitApplication({
    fullName: 'Meera Shah',
    email: 'meera@example.com',
    phone: '+91 98242 58000',
    city: 'Ahmedabad',
    experience: '3-5 years',
    currentEmployer: 'AgriTrade Co',
    currentCtc: '6 LPA',
    expectedCtc: '8 LPA',
    noticePeriod: '30 days',
    resumeFileName: 'meera-resume.pdf',
    resumeFileSize: 420000,
    linkedinUrl: 'https://linkedin.com/in/meerashah',
    coverNote: 'Experienced in Gujarat FMCG distribution.',
    consent: true,
  });
  assert.equal(receipt.ok, true);
  assert.match(receipt.referenceId, /^ARX-/);
});
