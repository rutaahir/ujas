from django.core.management import call_command
from django.test import TestCase
from rest_framework.test import APIClient


class UjasEnterpriseApiTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command('seed_ujas')

    def setUp(self):
        self.client = APIClient()

    def test_health_and_bootstrap(self):
        res = self.client.get('/api/v1/health/')
        self.assertEqual(res.status_code, 200)
        self.assertTrue(res.data['success'])

        boot = self.client.get('/api/v1/public/bootstrap/')
        self.assertEqual(boot.status_code, 200)
        data = boot.data['data']
        self.assertEqual(len(data['products']), 8)
        self.assertEqual(len(data['customers']), 5)

    def test_pack_size_rules_1kg(self):
        res = self.client.get('/api/v1/products/?pack_size=1+Kg')
        self.assertEqual(res.status_code, 200)
        slugs = [p['slug'] for p in res.data['data']]
        self.assertIn('chakki-atta', slugs)
        self.assertIn('maida-gold', slugs)
        self.assertNotIn('sooji', slugs)

    def test_auth_login_and_admin_dashboard(self):
        login_res = self.client.post(
            '/api/v1/auth/login/',
            {'email': 'admin@ujasfoods.com', 'password': 'Admin@12345'},
            format='json',
        )
        self.assertEqual(login_res.status_code, 200)
        token = login_res.data['data']['access']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')

        dash = self.client.get('/api/v1/admin/dashboard/')
        self.assertEqual(dash.status_code, 200)
        self.assertEqual(dash.data['data']['stats']['products'], 8)

    def test_public_enquiry_creates_notification(self):
        res = self.client.post(
            '/api/v1/submissions/enquiries/',
            {
                'enquiry_type': 'product',
                'name': 'Test Buyer',
                'email': 'buyer@example.com',
                'phone': '+91 99999 00000',
                'product_interest': 'Chakki Fresh Atta',
                'pack_size': '1 Kg',
                'message': 'Need 100 packs',
            },
            format='json',
        )
        self.assertEqual(res.status_code, 201)

    def test_global_search(self):
        res = self.client.get('/api/v1/search/?q=Chakki')
        self.assertEqual(res.status_code, 200)
        self.assertGreaterEqual(len(res.data['data']['products']), 1)
