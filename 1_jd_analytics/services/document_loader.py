"""Load raw text out of a JD file, whether it's a PDF or a Word document."""
from pathlib import Path

from docx import Document
from pypdf import PdfReader

from utils.helpers import get_file_extension


class UnsupportedFileTypeError(Exception):
    pass


def load_pdf_text(file_path: str) -> str:
    reader = PdfReader(file_path)
    pages = [page.extract_text() or "" for page in reader.pages]
    return "\n".join(pages)


def load_docx_text(file_path: str) -> str:
    doc = Document(file_path)
    parts = [p.text for p in doc.paragraphs]

    # Tables sometimes hold requirement bullet points too — don't skip them.
    for table in doc.tables:
        for row in table.rows:
            for cell in row.cells:
                if cell.text.strip():
                    parts.append(cell.text)

    return "\n".join(parts)


def load_document(file_path: str) -> str:
    """Dispatch to the right loader based on file extension. Returns raw text."""
    if not Path(file_path).exists():
        raise FileNotFoundError(f"No such file: {file_path}")

    ext = get_file_extension(file_path)
    if ext == ".pdf":
        text = load_pdf_text(file_path)
    elif ext == ".docx":
        text = load_docx_text(file_path)
    else:
        raise UnsupportedFileTypeError(f"Unsupported file type: {ext}")

    if not text.strip():
        raise ValueError(
            f"No extractable text found in {file_path}. "
            "It may be a scanned/image-based PDF that needs OCR."
        )

    return text
