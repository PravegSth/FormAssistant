from rest_framework import serializers

from .models import Field, FormEdition, Section


class FieldSerializer(serializers.ModelSerializer):
    class Meta:
        model = Field
        exclude = ["id", "section"]


class SectionSerializer(serializers.ModelSerializer):
    fields = FieldSerializer(many=True, read_only=True)

    class Meta:
        model = Section
        fields = ["key", "title", "fields"]


class FormEditionSerializer(serializers.ModelSerializer):
    code = serializers.CharField(source="form.code")
    title = serializers.CharField(source="form.title")
    sections = SectionSerializer(many=True, read_only=True)

    class Meta:
        model = FormEdition
        fields = ["code", "title", "edition_date", "sections"]
