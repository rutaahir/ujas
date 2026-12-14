import shutil
from pathlib import Path
from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.accounts.models import PermissionItem, Role, User
from apps.catalog.models import MediaAsset, Product, ProductCategory
from apps.cms.models import (
    BrochurePage,
    CareerJob,
    CustomerLogoItem,
    InfrastructureItem,
    NavMenuItem,
    PageContent,
    Recipe,
    RecognitionAward,
    TeamMember,
)
from apps.core.models import (
    EmailTemplate,
    Notification,
    SeoSetting,
    SiteSetting,
    ThemeSetting,
)


class Command(BaseCommand):
    help = 'Seed SQLite database with complete UJAS / Araxxa Foods enterprise data.'

    @transaction.atomic
    def handle(self, *args, **options):
        # 0. Copy real frontend assets into media/seeded/ so every module has real photos
        src_images_dir = settings.BASE_DIR.parent / 'src' / 'assets' / 'images'
        seeded_media_dir = Path(settings.MEDIA_ROOT) / 'seeded'
        seeded_media_dir.mkdir(parents=True, exist_ok=True)

        def seed_photo(rel_path: str, title: str = '', folder: str = 'seeded') -> str:
            src = src_images_dir / rel_path
            if not src.exists():
                return ''
            dest_rel = Path('seeded') / rel_path
            dest = Path(settings.MEDIA_ROOT) / dest_rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            if not dest.exists():
                shutil.copy2(src, dest)
            url = f'/media/{dest_rel.as_posix()}'
            if title:
                MediaAsset.objects.get_or_create(
                    file=dest_rel.as_posix(),
                    defaults={
                        'title': title,
                        'folder': folder,
                        'media_type': 'image',
                        'size_bytes': dest.stat().st_size,
                        'uploaded_by': 'seed_ujas',
                    },
                )
            return url

        img_chakki = seed_photo('hero-ujas-pouch.png', 'UJAS Chakki Fresh Atta Pouch', 'products')
        img_maida = seed_photo('product-gold-maida.png', 'UJAS Gold Maida Pouch', 'products')
        img_maida_new_pack = seed_photo('product-gold-maida-50kg.png', 'Gold Maida New Pack 30/50 Kg', 'products')
        img_maida_20kg = seed_photo('product-gold-maida-20kg.png', 'Gold Maida 20 Kg Bag', 'products')
        img_sooji = seed_photo('product-sooji.png', 'UJAS Sooji Pouch', 'products')
        img_sooji_20kg = seed_photo('product-sooji-20kg.png', 'UJAS Sooji 20 Kg Bag', 'products')
        img_sooji_50kg = seed_photo('product-sooji-50kg.png', 'Sooji 50 Kg Non-Branded Bag', 'products')
        img_bran_plus = seed_photo('product-bran-plus.png', 'UJAS Bran Plus 39 Kg Bag', 'products')
        img_bran_double = seed_photo('product-bran-double-plus.png', 'UJAS Bran Double Plus 49 Kg Bag', 'products')
        img_delux_bran = seed_photo('product-delux-fiber-bran.png', 'UJAS Delux Fiber Bran 49 Kg Bag', 'products')
        img_rava = seed_photo('product-rava.png', 'Araxxa Rava 50 Kg Bag', 'products')
        img_tandoori = seed_photo('product-tandoori-atta.png', 'Araxxa Tandoori Atta 30 Kg Bag', 'products')
        img_mill = seed_photo('chakki-mill-hd.png', 'Stone Chakki Mill', 'products')
        img_pack_range = seed_photo('ujas_product_pack_1796110449470.jpg', 'UJAS Product Pack Range', 'products')
        img_hero_bg = seed_photo('hero-bg-scene.jpg', 'UJAS Hero Wheat Scene', 'cms')
        img_story = seed_photo('our-story-family.jpg', 'Our Story Family Dining', 'cms')

        img_rotis = seed_photo('recipe-rotis-hd.jpg', 'Soft Rotis', 'recipes')
        img_puris = seed_photo('recipe-puris-hd.jpg', 'Golden Puris', 'recipes')
        img_halwa = seed_photo('recipe-halwa-hd.jpg', 'Sooji Halwa', 'recipes')
        img_upma = seed_photo('recipe-upma-hd.jpg', 'Vegetable Upma', 'recipes')
        img_naan = seed_photo('recipe-naan-hd.jpg', 'Butter Naan', 'recipes')

        img_equip = seed_photo('infra-equipment-hd.jpg', 'Modern Milling Equipment', 'infrastructure')
        img_ware = seed_photo('infra-warehouse-hd.jpg', 'Hygienic Warehousing', 'infrastructure')
        img_lab = seed_photo('infra-lab-qc.jpg', 'In-House QC Laboratory', 'infrastructure')
        img_trans = seed_photo('infra-transport-hd.jpg', 'In-House Fleet', 'infrastructure')
        img_team = seed_photo('team-director-1.jpg', 'Leadership Portrait', 'team')

        logo_kravour = seed_photo('logos/kravour-logo.png', 'Kravour Logo', 'customers')
        logo_hearty = seed_photo('logos/hearty-mart-logo.png', 'Hearty Mart Logo', 'customers')
        logo_ramdev = seed_photo('logos/ramdev-logo.png', 'Ramdev Logo', 'customers')

        # 1. Permissions & Roles
        perms = [
            ('cms.manage', 'Manage CMS Content', 'cms'),
            ('products.manage', 'Manage Products', 'catalog'),
            ('media.manage', 'Manage Media Library', 'catalog'),
            ('submissions.manage', 'Manage Enquiries & Applications', 'submissions'),
            ('users.manage', 'Manage Users & Roles', 'accounts'),
            ('settings.manage', 'Manage Site & SEO Settings', 'core'),
        ]
        perm_objs = []
        for code, name, mod in perms:
            p, _ = PermissionItem.objects.get_or_create(code=code, defaults={'name': name, 'module': mod})
            perm_objs.append(p)

        super_role, _ = Role.objects.get_or_create(
            slug='super-admin', defaults={'name': 'Super Admin', 'description': 'Full system control'}
        )
        super_role.permissions.set(perm_objs)

        editor_role, _ = Role.objects.get_or_create(
            slug='editor', defaults={'name': 'Content Editor', 'description': 'CMS & Catalog management'}
        )
        editor_role.permissions.set([p for p in perm_objs if p.module in ('cms', 'catalog')])

        Role.objects.get_or_create(slug='viewer', defaults={'name': 'Viewer', 'description': 'Standard user'})

        # 2. Default Admin User
        admin_user, created = User.objects.get_or_create(
            email='admin@ujasfoods.com',
            defaults={
                'full_name': 'UJAS Super Admin',
                'is_staff': True,
                'is_superuser': True,
                'is_email_verified': True,
                'job_title': 'Managing Administrator',
            },
        )
        if created:
            admin_user.set_password('Admin@12345')
            admin_user.save()
        admin_user.roles.add(super_role)

        # 3. Categories
        cat_map = {}
        for idx, (slug, name) in enumerate([
            ('flours', 'Flours'),
            ('semolina-rava', 'Semolina & Rava'),
            ('by-products', 'By-products'),
        ]):
            c, _ = ProductCategory.objects.get_or_create(slug=slug, defaults={'name': name, 'sort_order': idx})
            cat_map[name] = c

        # 4. Products (8 Wheat Essentials)
        products_data = [
            {
                'slug': 'chakki-atta',
                'name': 'Chakki Atta',
                'display_title': 'Chakki Fresh Atta',
                'category': 'Flours',
                'channel_tags': ['Retail packs', 'Bulk / B2B'],
                'tagline': '100% whole wheat flour for soft, wholesome and delicious rotis.',
                'short_description': '100% whole wheat flour for soft, wholesome and delicious rotis.',
                'overview': 'UJAS Chakki Fresh Atta is milled with stone-ground style freshness from carefully sourced wheat grains. Crafted to retain natural wheat aroma and balanced water absorption, it yields soft, wholesome rotis, parathas, and phulkas.',
                'texture': 'Fine whole-wheat with natural bran',
                'best_for': 'Soft rotis, parathas, phulkas, chapatis',
                'pack_sizes': ['1 Kg', '5 Kg', '30 Kg', '50 Kg'],
                'pack_note': 'Pack sizes editable for distributor & retail requirements.',
                'filter_css': 'contrast(1.03) saturate(1.04)',
                'ribbon_color': '#8B1E2D',
                'ribbon_text': 'Chakki Fresh Atta',
                'benefits': [
                    'Carefully sourced whole wheat grains',
                    'Stone-ground style freshness & soft dough',
                    'Hygienically processed with no additives',
                    'Consistent roti softness across batches',
                ],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Whole Wheat Flour (Chakki Style)'},
                    {'label': 'Packaging Options', 'value': '1 Kg, 5 Kg, 10 Kg, 25 Kg'},
                    {'label': 'Storage', 'value': 'Store in a cool, dry and hygienic place'},
                ],
                'uses': ['Everyday soft phulkas & rotis', 'Layered parathas & stuffed parathas', 'Traditional homestyle theplas'],
                'faqs': [
                    {'q': 'Is UJAS Chakki Fresh Atta available in 1 Kg?', 'a': 'Yes, Chakki Fresh Atta is available in 1 Kg, 5 Kg, 10 Kg, and 25 Kg packs.'},
                ],
                'sort_order': 1,
            },
            {
                'slug': 'maida-gold',
                'name': 'Maida Gold',
                'display_title': 'Gold Maida',
                'category': 'Flours',
                'channel_tags': ['Retail packs', 'Bulk / B2B'],
                'tagline': 'Refined for a smooth texture, ideal for puris, naans, cakes and baked creations.',
                'short_description': 'Refined for a smooth texture, ideal for puris, naans, cakes and baked creations.',
                'overview': 'UJAS Gold Maida is finely refined wheat flour milled using modern equipment and checked in our in-house quality laboratory.',
                'texture': 'Ultra-smooth, bright refined flour',
                'best_for': 'Puris, naans, cakes, snacks & baked creations',
                'pack_sizes': ['500 gm', '1 Kg', '20 Kg', '30 Kg', '50 Kg'],
                'pack_note': 'Consumer & Bulk packs (500 gm, 1 Kg, 20 Kg, 30 Kg, 50 Kg).',
                'filter_css': 'hue-rotate(-8deg) brightness(1.04) saturate(1.08)',
                'ribbon_color': '#A8782E',
                'ribbon_text': 'Gold Maida',
                'benefits': ['Smooth, uniform refined texture', 'Consistent dough elasticity', 'In-house QC checked · 100% Veg'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Refined Wheat Flour (Gold Grade)'},
                    {'label': 'Packaging Options', 'value': '500 gm, 1 Kg, 5 Kg, 25 Kg'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'ISO Standards', 'value': 'ISO 22000:2018 & ISO 9001:2015'},
                ],
                'uses': ['Fluffy golden puris and bhaturas', 'Tandoori naans and kulchas', 'Cakes, pastries, and sweets'],
                'faqs': [{'q': 'Is Gold Maida available in 1 Kg?', 'a': 'Yes, 500 gm, 1 Kg, 5 Kg, and 25 Kg.'}],
                'sort_order': 2,
            },
            {
                'slug': 'sooji',
                'name': 'Sooji',
                'display_title': 'UJAS Sooji',
                'category': 'Semolina & Rava',
                'channel_tags': ['Retail packs', 'Bulk / B2B'],
                'tagline': 'Premium quality semolina, perfect for halwa, upma and homestyle dishes.',
                'short_description': 'Premium quality semolina, perfect for halwa, upma and a variety of homestyle dishes.',
                'overview': 'UJAS Sooji is premium quality wheat semolina milled for clean granulation, rich golden roasting behaviour, and wholesome flavour.',
                'texture': 'Clean, even granular semolina',
                'best_for': 'Halwa, upma, uttapam, kheer & snacks',
                'pack_sizes': ['500 gm', '20 Kg', '30 Kg', '50 Kg'],
                'pack_note': 'Consumer & Bulk packs (500 gm, 20 Kg, 30 Kg, 50 Kg).',
                'filter_css': 'hue-rotate(16deg) brightness(1.03) saturate(1.1)',
                'ribbon_color': '#C77B30',
                'ribbon_text': 'Premium Sooji',
                'benefits': ['Even granulation', 'Rich golden roast aroma', 'Bold & Durum Wheat varieties'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Wheat Semolina (Sooji)'},
                    {'label': 'Packaging Options', 'value': '500 gm, 25 Kg'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                ],
                'uses': ['Traditional Sooji Halwa & Sheera', 'Savoury Upma & Rava Idli', 'Crispy Suji snacks'],
                'variants': [
                    {'name': 'Sooji Semolina Bold', 'description': 'Distinct granules prized for fluffy halwa and savoury breakfasts.'},
                    {'name': 'Durum Wheat Semolina', 'description': 'Rich amber-toned semolina for specialty culinary uses.'},
                ],
                'faqs': [],
                'sort_order': 3,
            },
            {
                'slug': 'gold-maida-new-pack',
                'name': 'Gold Maida New Pack',
                'display_title': 'Gold Maida (New Pack)',
                'category': 'Flours',
                'channel_tags': ['Bulk / B2B'],
                'tagline': 'Designer New Pack bulk refined flour in 30 Kg and 50 Kg commercial sacks.',
                'short_description': '100% Veg Gold Maida New Pack available in 30 Kg (₹1,150) & 50 Kg (₹1,800) bulk bags.',
                'overview': 'Milled by Araxxa Foods Private Limited at Bavla, Ahmedabad, Gold Maida New Pack delivers superior whiteness, elasticity, and consistent commercial bakery performance.',
                'texture': 'Ultra-fine bright refined flour',
                'best_for': 'Commercial bakeries, biscuits, pastries, namkeen & bulk trade',
                'pack_sizes': ['30 Kg', '50 Kg'],
                'pack_note': '30 Kg (M.R.P. ₹1,150) & 50 Kg (M.R.P. ₹1,800) · Batch AMO.',
                'ribbon_color': '#312E81',
                'ribbon_text': 'New Pack Bulk',
                'benefits': ['100% Vegetarian', 'Consistent commercial dough yield', 'FSSAI licensed Bavla mill'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Refined Wheat Flour (Gold Maida New Pack)'},
                    {'label': 'Packaging Options', 'value': '30 Kg, 50 Kg'},
                    {'label': 'Batch Code', 'value': 'AMO'},
                    {'label': 'MRP / Bulk Pricing', 'value': '30 Kg ₹1,150 · 50 Kg ₹1,800 (Incl. of all taxes)'},
                    {'label': 'Shelf Life', 'value': 'Best Before 3 Months from date of packing'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'Handling & Storage', 'value': 'Do not use Hook · Store in cool & dry place'},
                ],
                'uses': ['Industrial bakeries & biscuit plants', 'Wholesale & distributor supply'],
                'faqs': [],
                'sort_order': 4,
            },
            {
                'slug': 'gold-maida-20kg',
                'name': 'Gold Maida 20 Kg',
                'display_title': 'Gold Maida (20 Kg Bulk)',
                'category': 'Flours',
                'channel_tags': ['Bulk / B2B'],
                'tagline': 'ISO 22000, ISO 9001 & Halal certified 20 Kg Gold Maida bulk commercial bag.',
                'short_description': '20 Kg bulk Gold Maida pack (Batch AMO · M.R.P. ₹1,200 · Unit Sale Price ₹60/kg).',
                'overview': 'Certified under ISO 22000, ISO 9001:2015, Halal AQ49GQ1474, and FSSAI 10716001000108 for hotels, caterers, and sweet manufacturers.',
                'texture': 'Smooth, refined golden-white Maida',
                'best_for': 'HoReCa kitchens, mithai shops, commercial baking',
                'pack_sizes': ['20 Kg'],
                'pack_note': '20 Kg Bulk Bag · Batch AMO · M.R.P. ₹1,200 (₹60/kg).',
                'ribbon_color': '#7C2D12',
                'ribbon_text': '20 Kg Bulk',
                'benefits': ['ISO 22000 & 9001 certified', 'Halal AQ49GQ1474 certified', '100% Vegetarian'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Refined Wheat Flour (Gold Maida 20 Kg)'},
                    {'label': 'Packaging Options', 'value': '20 Kg'},
                    {'label': 'Batch Code', 'value': 'AMO'},
                    {'label': 'MRP / Bulk Pricing', 'value': '20 Kg ₹1,200 (Unit Sale Price ₹60/kg)'},
                    {'label': 'Shelf Life', 'value': 'Best Before 3 Months from date of packing'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'Halal Certification', 'value': 'AQ49GQ1474'},
                    {'label': 'Handling & Storage', 'value': 'Do not use Hook · Store in cool & dry place'},
                ],
                'uses': ['Hotels, restaurants & bakeries', 'Wholesale trade'],
                'faqs': [],
                'sort_order': 5,
            },
            {
                'slug': 'ujas-sooji-20kg',
                'name': 'UJAS Sooji 20 Kg',
                'display_title': 'UJAS Sooji (20 Kg Bulk)',
                'category': 'Semolina & Rava',
                'channel_tags': ['Bulk / B2B'],
                'tagline': 'ISO & Halal certified 20 Kg UJAS Sooji bulk pack for commercial kitchens.',
                'short_description': '20 Kg bulk UJAS Sooji (Batch AS08 · M.R.P. ₹1,200 · Unit Sale Price ₹60/kg).',
                'overview': 'Precision-milled semolina in a 20 Kg commercial sack with consistent particle size and rich roasting aroma.',
                'texture': 'Uniform golden granular semolina',
                'best_for': 'Catering halwa, upma, sweets & snack production',
                'pack_sizes': ['20 Kg'],
                'pack_note': '20 Kg Bulk Bag · Batch AS08 · M.R.P. ₹1,200 (₹60/kg).',
                'ribbon_color': '#EA580C',
                'ribbon_text': '20 Kg Sooji',
                'benefits': ['ISO 22000 & 9001 certified', 'Halal AQ49GQ1474 certified', 'Even granulation'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Wheat Semolina (UJAS Sooji 20 Kg)'},
                    {'label': 'Packaging Options', 'value': '20 Kg'},
                    {'label': 'Batch Code', 'value': 'AS08'},
                    {'label': 'MRP / Bulk Pricing', 'value': '20 Kg ₹1,200 (Unit Sale Price ₹60/kg)'},
                    {'label': 'Shelf Life', 'value': 'Best Before 3 Months from date of packing'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'Halal Certification', 'value': 'AQ49GQ1474'},
                    {'label': 'Handling & Storage', 'value': 'Do not use Hook · Store in cool & dry place'},
                ],
                'uses': ['Commercial sweet makers & catering', 'HoReCa & institutional kitchens'],
                'faqs': [],
                'sort_order': 6,
            },
            {
                'slug': 'sooji-non-branded',
                'name': 'Sooji Non Branded',
                'display_title': 'Sooji (Non-Branded)',
                'category': 'Semolina & Rava',
                'channel_tags': ['Bulk / B2B'],
                'tagline': '50 Kg Non-Branded commercial Sooji sack for industrial processors & wholesalers.',
                'short_description': '50 Kg Non-Branded Sooji bulk bag (Batch ASO · Best Before 45 Days from manufacture).',
                'overview': 'Bulk unbranded 50 Kg Sooji milled at Araxxa Foods Private Limited, Bavla for high-volume industrial buyers and repackers.',
                'texture': 'Clean granular semolina',
                'best_for': 'Industrial food manufacturing, bulk wholesale & repackers',
                'pack_sizes': ['50 Kg'],
                'pack_note': '50 Kg Non-Branded Bulk Bag · Batch ASO · Best Before 45 Days.',
                'ribbon_color': '#D97706',
                'ribbon_text': 'Non-Branded 50 Kg',
                'benefits': ['100% Vegetarian', 'High-volume 50 Kg sack', 'FSSAI licensed Bavla mill'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Wheat Semolina (Sooji Non-Branded)'},
                    {'label': 'Packaging Options', 'value': '50 Kg'},
                    {'label': 'Batch Code', 'value': 'ASO'},
                    {'label': 'Shelf Life', 'value': 'Best Before 45 Days from manufacture'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'Handling & Storage', 'value': 'Do not use Hook · Store in cool & dry place'},
                ],
                'uses': ['Industrial snack & pasta plants', 'Bulk agricultural & wholesale trade'],
                'faqs': [],
                'sort_order': 7,
            },
            {
                'slug': 'bran-plus',
                'name': 'Bran Plus',
                'display_title': 'Bran Plus',
                'category': 'By-products',
                'channel_tags': ['Bulk / B2B'],
                'tagline': 'High-nutrition wheat bran engineered for livestock feed & industrial fiber applications.',
                'short_description': 'Premium wheat bran 39 Kg bulk pack with verified Halal, ISO, and FSSAI compliance.',
                'overview': 'UJAS Bran Plus is clean, nutrient-rich wheat bran separated during precision roller milling at our Bavla facility.',
                'texture': 'Flaky natural wheat bran',
                'best_for': 'Dairy & livestock nutrition, feed mills, bulk trade',
                'pack_sizes': ['39 Kg'],
                'pack_note': '39 Kg Standard Bulk Bag · Batch ABO · M.R.P. ₹1,350.',
                'ribbon_color': '#B91C1C',
                'ribbon_text': 'Bran Plus',
                'benefits': ['ISO 22000 & 9001 certified milling', 'Halal & FSSAI compliant', 'Consistent fiber density'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Wheat Bran (Bran Plus Grade)'},
                    {'label': 'Packaging Options', 'value': '39 Kg'},
                    {'label': 'Batch Code', 'value': 'ABO'},
                    {'label': 'MRP / Pack Pricing', 'value': '39 Kg ₹1,350 (Incl. of all taxes)'},
                    {'label': 'Shelf Life', 'value': 'Best Before 3 Months from date of packing'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'Halal Certification', 'value': 'AQ49GQ1474'},
                    {'label': 'Handling & Storage', 'value': 'Do not use Hook · Store in cool & dry place'},
                ],
                'uses': ['Commercial cattle & dairy feed', 'Feed formulation mills'],
                'faqs': [],
                'sort_order': 8,
            },
            {
                'slug': 'bran-double-plus',
                'name': 'Bran Double Plus',
                'display_title': 'Bran Double Plus',
                'category': 'By-products',
                'channel_tags': ['Bulk / B2B'],
                'tagline': 'Coarse-cut high-fiber wheat bran 49 Kg pack with ISO 9001 & 14001 quality assurance.',
                'short_description': '49 Kg premium quality guaranteed wheat bran for commercial nutrition & bulk buyers.',
                'overview': 'UJAS Bran Double Plus delivers enriched coarse wheat bran packed in moisture-resistant 49 Kg woven bags.',
                'texture': 'Coarse flaky high-fiber bran',
                'best_for': 'Dairy farms, commercial feed plants, wholesalers',
                'pack_sizes': ['49 Kg'],
                'pack_note': '49 Kg Bulk Bag · Batch ABO · M.R.P. ₹1,350.',
                'ribbon_color': '#78350F',
                'ribbon_text': 'Bran Double Plus',
                'benefits': ['100% Premium Quality Guaranteed', 'ISO 9001:2015 & ISO 14001:2015', 'Halal & FSSAI certified'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Enriched Wheat Bran (Double Plus)'},
                    {'label': 'Packaging Options', 'value': '49 Kg'},
                    {'label': 'Batch Code', 'value': 'ABO'},
                    {'label': 'MRP / Pack Pricing', 'value': '49 Kg ₹1,350 (Incl. of all taxes)'},
                    {'label': 'Shelf Life', 'value': 'Best Before 90 Days from packaging'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'Halal Certification', 'value': 'AQ49GQ1474'},
                    {'label': 'ISO Standards', 'value': 'ISO 9001:2015 & ISO 14001:2015'},
                    {'label': 'Handling & Storage', 'value': 'Do not use Hook · Store in cool & dry place'},
                ],
                'uses': ['High-yield dairy feed', 'Bulk agricultural distribution'],
                'faqs': [],
                'sort_order': 9,
            },
            {
                'slug': 'delux-fiber-bran',
                'name': 'Delux Fiber Bran',
                'display_title': 'Delux Fiber Bran',
                'category': 'By-products',
                'channel_tags': ['Bulk / B2B'],
                'tagline': 'Superior dietary & agricultural wheat fiber bran in 49 Kg commercial bags.',
                'short_description': 'High-purity Delux Fiber Bran 49 Kg pack certified under ISO 9001, ISO 14001, Halal & FSSAI.',
                'overview': 'UJAS Delux Fiber Bran is our top-tier high-fiber wheat bran grade crafted for optimal digestibility and purity.',
                'texture': 'Clean broad-flake high-fiber bran',
                'best_for': 'Premium feed formulation & bulk fiber supply',
                'pack_sizes': ['49 Kg'],
                'pack_note': '49 Kg Bulk Bag · Batch ADBO · M.R.P. ₹1,500.',
                'ribbon_color': '#166534',
                'ribbon_text': 'Delux Fiber Bran',
                'benefits': ['Highest fiber retention', 'ISO 9001:2015 & ISO 14001:2015', 'Halal & FSSAI certified'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'High-Fiber Wheat Bran (Delux Grade)'},
                    {'label': 'Packaging Options', 'value': '49 Kg'},
                    {'label': 'Batch Code', 'value': 'ADBO'},
                    {'label': 'MRP / Pack Pricing', 'value': '49 Kg ₹1,500 (Incl. of all taxes)'},
                    {'label': 'Shelf Life', 'value': 'Best Before 90 Days from packaging'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'Halal Certification', 'value': 'AQ49GQ1474'},
                    {'label': 'ISO Standards', 'value': 'ISO 9001:2015 & ISO 14001:2015'},
                    {'label': 'Handling & Storage', 'value': 'Do not use Hook · Store in cool & dry place'},
                ],
                'uses': ['Premium livestock nutrition', 'Wholesale & institutional supply'],
                'faqs': [],
                'sort_order': 10,
            },
            {
                'slug': 'rava',
                'name': 'Rava',
                'display_title': 'UJAS Rava',
                'category': 'Semolina & Rava',
                'channel_tags': ['Bulk / B2B'],
                'tagline': 'Fine-granulated Bombay Rava in 50 Kg commercial bulk sacks for HoReCa & food processors.',
                'short_description': 'Non-branded 50 Kg bulk Rava pack milled by Araxxa Foods Private Limited.',
                'overview': 'Milled for uniform fine granulation and clean roasting performance, ideal for commercial kitchens, caterers, and snack manufacturers.',
                'texture': 'Fine, uniform golden-white Rava',
                'best_for': 'Upma, idli, sweets, namkeen & catering',
                'pack_sizes': ['30 Kg', '50 Kg'],
                'pack_note': '30 Kg & 50 Kg Non-Branded Bulk Pack · Batch ARO · Best Before 45 Days.',
                'ribbon_color': '#BE185D',
                'ribbon_text': 'Bulk Rava',
                'benefits': ['Consistent fine granulation', '100% Vegetarian', 'FSSAI licensed Bavla mill'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Wheat Rava (Non-Branded Bulk)'},
                    {'label': 'Packaging Options', 'value': '50 Kg'},
                    {'label': 'Batch Code', 'value': 'ARO'},
                    {'label': 'Shelf Life', 'value': 'Best Before 45 Days from manufacture'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'Handling & Storage', 'value': 'Do not use Hook · Store in cool & dry place'},
                ],
                'uses': ['Commercial catering & tiffin kitchens', 'Sweet & namkeen manufacturers'],
                'faqs': [],
                'sort_order': 11,
            },
            {
                'slug': 'tandoori-atta',
                'name': 'Tandoori Atta',
                'display_title': 'Tandoori Atta',
                'category': 'Flours',
                'channel_tags': ['Bulk / B2B'],
                'tagline': 'Specialty high-elasticity wheat flour in 30 Kg sacks crafted for crisp, soft tandoori rotis.',
                'short_description': 'Non-branded 30 Kg Tandoori Atta bulk pack for restaurants, hotels, and catering kitchens.',
                'overview': 'Specially balanced protein and granulation profile engineered for high-heat clay tandoors without tearing or drying.',
                'texture': 'Silky high-gluten tandoori wheat flour',
                'best_for': 'Tandoori rotis, naans, lachha parathas, HoReCa',
                'pack_sizes': ['30 Kg', '50 Kg'],
                'pack_note': '30 Kg & 50 Kg Non-Branded Bulk Pack · Batch ATO · Best Before 45 Days.',
                'ribbon_color': '#DC2626',
                'ribbon_text': 'Tandoori Atta',
                'benefits': ['Superior dough stretch for tandoors', '100% Vegetarian', 'Consistent HoReCa performance'],
                'specifications': [
                    {'label': 'Product Type', 'value': 'Tandoori Wheat Flour (Non-Branded Bulk)'},
                    {'label': 'Packaging Options', 'value': '30 Kg'},
                    {'label': 'Batch Code', 'value': 'ATO'},
                    {'label': 'Shelf Life', 'value': 'Best Before 45 Days from manufacture'},
                    {'label': 'FSSAI License', 'value': '10716001000108'},
                    {'label': 'Handling & Storage', 'value': 'Do not use Hook · Store in cool & dry place'},
                ],
                'uses': ['Hotels, restaurants & dhabas', 'Banquet & industrial catering'],
                'faqs': [],
                'sort_order': 12,
            },
        ]

        product_photos = {
            'chakki-atta': img_chakki,
            'maida-gold': img_maida,
            'sooji': img_sooji,
            'gold-maida-new-pack': img_maida_new_pack,
            'gold-maida-20kg': img_maida_20kg,
            'ujas-sooji-20kg': img_sooji_20kg,
            'sooji-non-branded': img_sooji_50kg,
            'bran-plus': img_bran_plus,
            'bran-double-plus': img_bran_double,
            'delux-fiber-bran': img_delux_bran,
            'rava': img_rava,
            'tandoori-atta': img_tandoori,
        }
        Product.objects.exclude(slug__in=list(product_photos.keys())).delete()
        for pdata in products_data:
            cat_ref = cat_map.get(pdata['category'])
            pdata['image_url'] = product_photos.get(pdata['slug'], img_chakki)
            Product.objects.update_or_create(
                slug=pdata['slug'],
                defaults={**pdata, 'category_ref': cat_ref},
            )

        # 5. Valuable Customers
        cust_logos = {
            'kravour': logo_kravour,
            'hearty-mart': logo_hearty,
            'ramdev': logo_ramdev,
            'shareat': '/media/seeded/logos/shareat-logo.png',
            'roble': '/media/seeded/logos/roble-logo.png',
        }
        for idx, (slug, name, tagline) in enumerate([
            ('kravour', 'Kravour', 'Foods Pvt. Ltd.'),
            ('hearty-mart', 'Hearty Mart', 'Faith | Hope | Development'),
            ('ramdev', 'Ramdev', 'Since 1965'),
            ('shareat', 'shareat', 'eat • love • enjoy!'),
            ('roble', 'Roble', 'Love at first bite'),
        ]):
            CustomerLogoItem.objects.update_or_create(
                slug=slug,
                defaults={
                    'name': name,
                    'tagline': tagline,
                    'logo_url': cust_logos.get(slug, ''),
                    'sort_order': idx,
                },
            )

        # 6. Recipes
        recipe_photos = {
            'soft-rotis': img_rotis,
            'golden-puris': img_puris,
            'sooji-halwa': img_halwa,
            'vegetable-upma': img_upma,
            'butter-naan': img_naan,
        }
        recipes_data = [
            ('soft-rotis', 'Soft Rotis with Chakki Fresh Atta', 'Soft Phulka Rotis', 'chakki-atta', 'UJAS Chakki Fresh Atta', '15 mins', '15 mins', '4 servings'),
            ('golden-puris', 'Golden Puris with Gold Maida', 'Crisp Golden Puris', 'maida-gold', 'UJAS Gold Maida', '15 mins', '15 mins', '4 servings'),
            ('sooji-halwa', 'Sooji Halwa with UJAS Sooji', 'Festive Sooji Halwa', 'sooji', 'UJAS Sooji', '10 mins', '20 mins', '4 servings'),
            ('vegetable-upma', 'Fluffy Vegetable Upma', 'South Indian Upma', 'upma-rava', 'UJAS Upma Rava', '10 mins', '15 mins', '4 servings'),
            ('butter-naan', 'Restaurant-Style Butter Naan', 'Tandoori Butter Naan', 'maida-gold', 'UJAS Gold Maida', '45 mins', '15 mins', '6 naans'),
        ]
        for idx, (slug, title, dish, pslug, pname, prep, cook, serv) in enumerate(recipes_data):
            Recipe.objects.update_or_create(
                slug=slug,
                defaults={
                    'title': title,
                    'dish_name': dish,
                    'product_slug': pslug,
                    'product_name': pname,
                    'prep_time': prep,
                    'cook_time': cook,
                    'servings': serv,
                    'image_key': recipe_photos.get(slug, img_rotis),
                    'ingredients': ['2 cups UJAS Flour', 'Water as required', 'Salt & Ghee'],
                    'steps': ['Knead or roast gently', 'Cook until golden and aromatic', 'Serve warm'],
                    'sort_order': idx,
                },
            )

        # 7. Team, Infrastructure, Awards, Jobs, Brochure
        TeamMember.objects.update_or_create(
            name='Senior Processing Technologist',
            defaults={
                'role_title': 'Head of Milling & Food Science',
                'department': 'Quality & Processing',
                'bio': 'Leads our team of food scientists and quality experts ensuring batch-to-batch purity and consistency.',
                'image_key': img_team,
                'sort_order': 1,
            },
        )
        infra_photos = {
            'equipment': img_equip,
            'warehouse': img_ware,
            'lab-qc': img_lab,
            'transport': img_trans,
        }
        for idx, (slug, title, desc) in enumerate([
            ('equipment', 'Modern Milling Equipment', 'Automated hygienic wheat cleaning, grinding, and sifting lines.'),
            ('warehouse', 'Hygienic Warehousing', 'Clean, moisture-controlled storage in Bavla, Ahmedabad.'),
            ('lab-qc', 'In-House QC Laboratory', 'Batch-by-batch testing for moisture, protein, and granulation.'),
            ('transport', 'In-House Fleet', 'Reliable mill-to-market dispatch across India and export ports.'),
        ]):
            InfrastructureItem.objects.update_or_create(
                slug=slug,
                defaults={
                    'title': title,
                    'description': desc,
                    'image_key': infra_photos.get(slug, img_equip),
                    'sort_order': idx,
                },
            )

        RecognitionAward.objects.get_or_create(
            title='Trusted Bulk Wheat Derivatives Supplier',
            defaults={'issuer': 'Gujarat Food & Agro Trade', 'year': '2025', 'description': 'Recognized for consistent quality since 2016.'},
        )

        CareerJob.objects.get_or_create(
            slug='quality-control-analyst',
            defaults={
                'title': 'Quality Control Analyst',
                'department': 'Quality Assurance',
                'location': 'Bavla, Ahmedabad, Gujarat',
                'experience': '2–4 Years',
                'summary': 'Conduct batch testing for moisture, gluten strength, and granulation in our in-house laboratory.',
                'responsibilities': ['Batch lab testing', 'Documentation & QC signoff'],
                'requirements': ['B.Sc / M.Sc in Food Technology or Chemistry'],
            },
        )

        BrochurePage.objects.get_or_create(
            page_num=1,
            defaults={
                'eyebrow': 'CORPORATE PROFILE',
                'title': 'UJAS — The Goodness of Every Grain',
                'subtitle': 'A Brand by Araxxa Foods Private Limited',
                'body': 'Established in 2016 in Ahmedabad, Gujarat, Araxxa Foods Pvt. Ltd. unites heritage purity with modern milling.',
                'highlights': ['Founded 2016 • Bavla, Ahmedabad', 'Retail & Bulk B2B Supply', 'In-House QC Lab'],
            },
        )

        # 8. CMS Sections, Settings, Theme, SEO, Nav, Email Templates
        cms_sections = [
            ('hero', 'home', 'The Goodness of Every Grain', 'Stone-milled warmth meets modern hygiene.', {'cta_label': 'Explore Products', 'cta_href': '/products', 'image_url': img_hero_bg}),
            ('about_ujas_end', 'home', 'About UJAS — The Goodness of Every Grain', 'A flagship brand of Araxxa Foods Pvt. Ltd., established 2016.', {'established': '2016', 'location': 'Bavla, Ahmedabad', 'image_url': img_story}),
            ('valuable_customers', 'home', 'Valuable Customers', 'Trusted partnerships across retail & food manufacturing.', {'image_url': img_pack_range}),
        ]
        for key, pslug, title, sub, content in cms_sections:
            PageContent.objects.update_or_create(
                section_key=key, defaults={'page_slug': pslug, 'title': title, 'subtitle': sub, 'content': content}
            )

        for idx, (label, href) in enumerate([
            ('Home', '#/home'),
            ('About Us', '#/about'),
            ('Products', '#/products'),
            ('Recipes', '#/recipes'),
            ('Quality', '#/quality'),
            ('Export', '#/export'),
            ('Brochure', '#/brochure'),
            ('Career', '#/career'),
            ('Contact Us', '#/contact'),
        ]):
            NavMenuItem.objects.get_or_create(location='header', label=label, defaults={'href': href, 'sort_order': idx})

        SiteSetting.objects.update_or_create(
            key='company_info',
            defaults={
                'category': 'general',
                'value': {
                    'brand': 'UJAS',
                    'company': 'ARAXXA FOODS PVT. LTD.',
                    'established': '2016',
                    'address': 'Bavla, Ahmedabad, Gujarat, India',
                    'short_address': 'Bavla, Ahmedabad, Gujarat',
                    'email': 'info@araxxafoods.in',
                    'contact_email': 'contact@araxxafoods.in',
                    'phone': '+91 720 104 2999',
                    'phone_secondary': '',
                    'whatsapp': '917201042999',
                    'map_query': 'Araxxa Foods Private Limited, Bavla, Ahmedabad, Gujarat',
                    'map_directions_url': 'https://www.google.com/maps/search/?api=1&query=Araxxa+Foods+Private+Limited+Bavla+Ahmedabad+Gujarat',
                    'footer_summary': 'Leading providers in the industry for bulk supply of Sooji Flour, Maida Flour, and Rava Flour, ensuring superior quality standards.',
                    'copyright_text': '© 2025 ARAXXA FOODS | All Rights Reserved | Developed & Maintained BY TECHNOADVISER',
                },
            },
        )
        ThemeSetting.objects.get_or_create(key='default')
        SeoSetting.objects.update_or_create(
            route_path='/home',
            defaults={
                'title': 'UJAS by Araxxa Foods — The Goodness of Every Grain',
                'meta_description': 'Premium Chakki Fresh Atta, Gold Maida, Sooji, Upma Rava, and bulk wheat derivatives from Araxxa Foods Pvt. Ltd.',
            },
        )
        EmailTemplate.objects.get_or_create(
            slug='welcome',
            defaults={
                'name': 'Welcome Email',
                'subject': 'Welcome to UJAS / Araxxa Foods',
                'html_body': '<h1>Welcome {{full_name}}</h1><p>Thank you for joining UJAS.</p>',
            },
        )
        if not Notification.objects.exists():
            Notification.objects.create(
                title='Django SQLite Backend Ready',
                message='All UJAS CMS, Catalog, Auth, and Submission APIs are live and seeded.',
                category='system',
            )

        self.stdout.write(self.style.SUCCESS('Successfully seeded UJAS SQLite database!'))
