from django.conf import settings
from django.core.management import call_command
from django.test import TestCase
from django.urls import reverse

from .models import Field

GUIDANCE = settings.BASE_DIR.parent / "content/i-765/2025-08-21/guidance.yaml"


class LoadGuidanceTests(TestCase):
    def test_loading_twice_does_not_duplicate_fields(self):
        call_command("load_guidance", GUIDANCE, verbosity=0)
        call_command("load_guidance", GUIDANCE, verbosity=0)

        self.assertEqual(Field.objects.count(), 5)
        self.assertEqual(Field.objects.first().key, "family-name")


class FormDetailTests(TestCase):
    def test_returns_sections_and_fields(self):
        call_command("load_guidance", GUIDANCE, verbosity=0)

        response = self.client.get(reverse("form-detail", args=["i-765"]))

        self.assertEqual(response.status_code, 200)
        fields = response.json()["sections"][0]["fields"]
        self.assertEqual(len(fields), 5)
        self.assertEqual(fields[0]["example"], "SHARMA")

    def test_unknown_form_returns_404(self):
        response = self.client.get(reverse("form-detail", args=["i-999"]))

        self.assertEqual(response.status_code, 404)
