"""Validate extracted output against the shared contract before export."""
from pydantic import ValidationError

from models.schema import ExtractedSkillList


class SchemaValidationError(Exception):
    """Raised when extracted data does not conform to the shared contract."""


def validate_extracted_output(data: dict) -> ExtractedSkillList:
    """
    Validate a dict against the ExtractedSkillList model.
    Returns the parsed model on success, raises SchemaValidationError on failure
    with a readable message (useful for surfacing LLM formatting mistakes).
    """
    try:
        return ExtractedSkillList(**data)
    except ValidationError as e:
        raise SchemaValidationError(f"Output failed schema validation: {e}") from e
