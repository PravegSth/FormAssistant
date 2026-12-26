import sys
from pathlib import Path

import pypdfium2 as pdfium

pdf_path, out_dir = Path(sys.argv[1]), Path(sys.argv[2])
out_dir.mkdir(parents=True, exist_ok=True)

pdf = pdfium.PdfDocument(pdf_path)
for number, page in enumerate(pdf, start=1):
    page.render(scale=2).to_pil().save(out_dir / f"page-{number}.png")
