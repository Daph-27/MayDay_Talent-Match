"""
JD Analytics — Phase 2, Feature 1.

CLI entrypoint: given a JD file (PDF or DOCX), extract a structured skill
list in the shared team format and write it to output/extracted_jd.json.

Usage:
    python app.py input/sample1.pdf
    python app.py input/sample2.docx --output output/my_result.json
"""
import argparse
import sys
from pathlib import Path

import config
from models.validator import SchemaValidationError, validate_extracted_output
from services.document_loader import UnsupportedFileTypeError, load_document
from services.exporter import export_result
from services.llm_service import LLMExtractionError, extract_skills_from_jd
from services.post_processor import post_process
from services.section_extractor import extract_high_signal_sections


def run(input_path: str, output_path: str) -> None:
    print(f"[1/5] Loading document: {input_path}")
    raw_text = load_document(input_path)

    print("[2/5] Extracting high-signal sections...")
    prepared_text = extract_high_signal_sections(raw_text)

    print(f"[3/5] Calling LLM ({config.LLM_MODEL}) for skill extraction...")
    raw_extraction = extract_skills_from_jd(prepared_text)

    print("[4/5] Normalizing, deduping, and validating against shared schema...")
    processed = post_process(raw_extraction, source_file=Path(input_path).name)
    validated = validate_extracted_output(processed)

    print(f"[5/5] Writing output to {output_path}")
    export_result(validated, output_path)

    print(
        f"\nDone. Extracted {validated.summary.total_skills} skills "
        f"({validated.summary.required_skills} required, "
        f"{validated.summary.preferred_skills} preferred)."
    )


def main():
    parser = argparse.ArgumentParser(description="Extract skills from a job description.")
    parser.add_argument("input_file", help="Path to a JD file (.pdf or .docx)")
    parser.add_argument(
        "--output", "-o",
        default=str(config.DEFAULT_OUTPUT_PATH),
        help="Where to write the extracted JSON (default: output/extracted_jd.json)",
    )
    args = parser.parse_args()

    try:
        run(args.input_file, args.output)
    except (FileNotFoundError, UnsupportedFileTypeError, LLMExtractionError, SchemaValidationError, ValueError) as e:
        print(f"\nError: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
