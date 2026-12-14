from django.test import TestCase
from .pipeline import extract_entities_from_text
from .validators import (
    compute_lead_status_and_confidence,
    deduplicate_addresses,
    normalize_spoken_numbers,
    validate_email,
    validate_gstin,
    validate_phone,
)


class LeadValidatorsAndRegressionTests(TestCase):
    def test_phone_normalization_india(self):
        res = validate_phone('98765 43210')
        self.assertTrue(res['valid'])
        self.assertEqual(res['normalized'], '+919876543210')

    def test_spoken_numbers_normalization(self):
        text = 'call nine eight seven six five four three two one zero please'
        self.assertIn('9876543210', normalize_spoken_numbers(text))

    def test_email_typo_and_issuer_rejection(self):
        typo = validate_email('sales@gmial.com')
        self.assertEqual(typo['suggestion'], 'sales@gmail.com')

        issuer = validate_email('info@universalcertifications.com')
        self.assertTrue(issuer['is_issuer'])
        self.assertFalse(issuer['valid'])

    def test_gstin_checksum_and_state_check(self):
        invalid = validate_gstin('24AAACA1234A1Z0')
        self.assertFalse(invalid['valid'])

    def test_address_deduplication_keeps_distinct_addresses(self):
        addrs = [
            'Survey No 58/246, Village Dhedhal, Bavla 382220, Ahmedabad, Gujarat',
            'Survey No 58/246, Village Dhedhal, Bavla 382220, Ahmedabad, Gujarat',
            'Plot 42, GIDC Kasor, Anand 388460, Gujarat',
        ]
        res = deduplicate_addresses(addrs)
        self.assertEqual(len(res), 2)
        self.assertTrue(res[0]['is_primary'])
        self.assertFalse(res[1]['is_primary'])

    def test_araxxa_iso_certificate_regression(self):
        """Ensure certifying body email is separated into related_entities, NOT saved as lead email."""
        sample_cert = """
        Universal Certification Services Pvt. Ltd.
        info@universalcertifications.com
        This is to certify that
        ARAXXA FOODS PRIVATE LIMITED
        Survey No. 58/246, Village Dhedhal, Tal. Bavla, Ahmedabad, Gujarat 382220
        """
        out = extract_entities_from_text(sample_cert, [], '', '', doc_type='certificate', base_source='pdf_text')
        field_map = {f['field_name']: f['value'] for f in out['fields']}
        self.assertIn('ARAXXA FOODS PRIVATE LIMITED', field_map.get('company_name', '').upper())
        self.assertNotIn('primary_email', field_map)
        self.assertTrue(any(r['value'] == 'info@universalcertifications.com' for r in out['related_entities']))

    def test_confidence_never_jumps_without_human_edit(self):
        fields = [
            {'field_name': 'company_name', 'value': 'Araxxa Foods', 'confidence': 0.88, 'validator_status': 'pass'},
            {'field_name': 'primary_phone', 'value': '+917201042999', 'confidence': 0.88, 'validator_status': 'pass'},
        ]
        conf, status = compute_lead_status_and_confidence(fields)
        self.assertEqual(conf, 0.88)
        self.assertEqual(status, 'NEEDS_REVIEW')
