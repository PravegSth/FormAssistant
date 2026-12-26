from pathlib import Path

import yaml
from django.core.management.base import BaseCommand
from django.db import transaction

from guidance.models import Field, Form, FormEdition, Section


class Command(BaseCommand):
    help = "Load form guidance from a YAML file into the database"

    def add_arguments(self, parser):
        parser.add_argument("path", type=Path)

    @transaction.atomic
    def handle(self, *args, **options):
        data = yaml.safe_load(options["path"].read_text(encoding="utf-8"))

        form, _ = Form.objects.update_or_create(
            code=data["code"], defaults={"title": data["title"]}
        )
        edition, _ = FormEdition.objects.get_or_create(
            form=form, edition_date=data["edition_date"]
        )

        # The YAML file is the source of truth, so replace what was there.
        edition.sections.all().delete()

        for section_position, section_data in enumerate(data["sections"], start=1):
            fields = section_data.pop("fields")
            section = Section.objects.create(
                edition=edition, position=section_position, **section_data
            )
            new_fields = []
            for field_position, field_data in enumerate(fields, start=1):
                x, y, width, height = field_data.pop("box")
                field = Field(
                    section=section,
                    position=field_position,
                    box_x=x,
                    box_y=y,
                    box_width=width,
                    box_height=height,
                    **field_data,
                )
                field.clean_fields(exclude=["section"])
                new_fields.append(field)
            Field.objects.bulk_create(new_fields)

        self.stdout.write(self.style.SUCCESS(f"Loaded {edition}"))
