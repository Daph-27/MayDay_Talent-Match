"""Write the final, validated extraction result to disk as JSON."""
from models.schema import ExtractedSkillList
from utils.helpers import save_json


def export_result(result: ExtractedSkillList, output_path: str) -> None:
    save_json(result.model_dump(), output_path)
