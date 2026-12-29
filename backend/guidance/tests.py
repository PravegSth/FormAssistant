from django.conf import settings
from django.core.management import call_command
from django.test import TestCase
from django.urls import reverse

from .models import Field, Form

GUIDANCE = settings.BASE_DIR.parent / "content/i-765/2025-08-21/guidance.yaml"


class LoadGuidanceTests(TestCase):
    def test_loading_twice_does_not_duplicate_fields(self):
        call_command("load_guidance", GUIDANCE, verbosity=0)
        count = Field.objects.count()
        call_command("load_guidance", GUIDANCE, verbosity=0)

        self.assertGreater(count, 0)
        self.assertEqual(Field.objects.count(), count)

    def test_loads_every_guide_without_a_path(self):
        call_command("load_guidance", verbosity=0)

        folders = {path.name for path in GUIDANCE.parents[2].iterdir()}
        codes = set(Form.objects.values_list("code", flat=True))
        self.assertEqual(codes, folders)


class FormDetailTests(TestCase):
    def test_returns_sections_and_fields(self):
        call_command("load_guidance", GUIDANCE, verbosity=0)

        response = self.client.get(reverse("form-detail", args=["i-765"]))

        self.assertEqual(response.status_code, 200)
        section = response.json()["sections"][0]
        self.assertEqual(section["key"], "part-1")
        self.assertEqual(section["fields"][0]["key"], "reason-for-applying")

    def test_unknown_form_returns_404(self):
        response = self.client.get(reverse("form-detail", args=["i-999"]))

        self.assertEqual(response.status_code, 404)
