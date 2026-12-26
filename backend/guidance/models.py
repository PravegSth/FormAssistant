from django.db import models


class Form(models.Model):
    code = models.SlugField(unique=True)  # "i-765"
    title = models.CharField(max_length=200)

    def __str__(self):
        return self.code


class FormEdition(models.Model):
    form = models.ForeignKey(Form, on_delete=models.CASCADE, related_name="editions")
    edition_date = models.DateField()

    class Meta:
        ordering = ["-edition_date"]
        constraints = [
            models.UniqueConstraint(
                fields=["form", "edition_date"], name="unique_form_edition"
            )
        ]

    def __str__(self):
        return f"{self.form} ({self.edition_date})"


class Section(models.Model):
    edition = models.ForeignKey(
        FormEdition, on_delete=models.CASCADE, related_name="sections"
    )
    key = models.SlugField()
    title = models.CharField(max_length=200)
    position = models.PositiveIntegerField()

    class Meta:
        ordering = ["position"]
        constraints = [
            models.UniqueConstraint(
                fields=["edition", "key"], name="unique_section_key"
            )
        ]

    def __str__(self):
        return self.title


class Field(models.Model):
    section = models.ForeignKey(
        Section, on_delete=models.CASCADE, related_name="fields"
    )
    key = models.SlugField()  # stable ID, e.g. "family-name"
    item_number = models.CharField(max_length=20, blank=True)
    label = models.CharField(max_length=300)
    meaning = models.TextField()
    # List of {"label": ..., "text": ...}, shown as bullet points
    options = models.JSONField(default=list, blank=True)
    note = models.TextField(blank=True)
    why_asked = models.TextField(blank=True)
    where_to_find = models.TextField(blank=True)
    example = models.CharField(max_length=300, blank=True)
    who_to_ask = models.TextField(blank=True)
    source_url = models.URLField()
    last_reviewed = models.DateField()
    position = models.PositiveIntegerField()

    page = models.PositiveIntegerField()
    # Position of the blank, as a percentage of the page size
    box_x = models.FloatField()
    box_y = models.FloatField()
    box_width = models.FloatField()
    box_height = models.FloatField()

    class Meta:
        ordering = ["position"]
        constraints = [
            models.UniqueConstraint(
                fields=["section", "key"], name="unique_field_key"
            )
        ]

    def __str__(self):
        return self.label
