import os
import sys

import pytest
from docx import Document

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from services.document_loader import UnsupportedFileTypeError, load_document, load_docx_text


def test_load_docx_text(tmp_path):
    doc = Document()
    doc.add_paragraph("Key Responsibilities")
    doc.add_paragraph("Build scalable APIs using Python and PostgreSQL.")
    file_path = tmp_path / "sample.docx"
    doc.save(str(file_path))

    text = load_docx_text(str(file_path))
    assert "Key Responsibilities" in text
    assert "PostgreSQL" in text


def test_load_document_missing_file():
    with pytest.raises(FileNotFoundError):
        load_document("does_not_exist.pdf")


def test_load_document_unsupported_type(tmp_path):
    file_path = tmp_path / "sample.txt"
    file_path.write_text("just some text")

    with pytest.raises(UnsupportedFileTypeError):
        load_document(str(file_path))
