import json
from pathlib import Path
from typing import Dict, List


def load_aliases(path: str | None = None) -> Dict[str, List[str]]:
    if path is None:
        path = Path(__file__).resolve().parent.parent / "data" / "aliases.json"
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)
