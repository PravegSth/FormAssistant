from django.http import Http404
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import FormEdition
from .serializers import FormEditionSerializer


@api_view(["GET"])
def form_detail(request, code):
    edition = (
        FormEdition.objects.filter(form__code=code)
        .select_related("form")
        .prefetch_related("sections__fields")
        .first()
    )
    if edition is None:
        raise Http404
    return Response(FormEditionSerializer(edition).data)
