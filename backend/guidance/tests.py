from django.conf import settings
from django.core.management import call_command
from django.test import TestCase

from .models import Field

GUIDANCE = settings.BASE_DIR.parent / "content/i-765/2025-08-21/guidance.yaml"


class LoadGuidanceTests(TestCase):
    def test_loading_twice_does_not_duplicate_fields(self):
        call_command("load_guidance", GUIDANCE, verbosity=0)
        call_command("load_guidance", GUIDANCE, verbosity=0)

        self.assertEqual(Field.objects.count(), 5)
        self.assertEqual(Field.objects.first().key, "family-name")
