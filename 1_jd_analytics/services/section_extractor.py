"""
Find the high-signal parts of a JD ("Key Responsibilities", "What We're
Looking For", etc.) and surface them first, since that's where skill
signal concentrates. We still keep the full text as fallback context —
this is a re-ordering/highlighting step, not a lossy filter.
"""
import re

from utils.constants import HIGH_SIGNAL_SECTION_HEADERS


def _find_section_spans(text: str):
    """
    Return a list of (header, start_index) for every recognized header
    found in the text, sorted by position.
    """
    spans = []
    lower_text = text.lower()

    for header in HIGH_SIGNAL_SECTION_HEADERS:
        for match in re.finditer(re.escape(header), lower_text):
            spans.append((header, match.start()))

    spans.sort(key=lambda x: x[1])
    return spans


def extract_high_signal_sections(text: str) -> str:
    """
    Returns a string with high-signal sections pulled to the front,
    followed by a separator and the full original text as context.
    If no known headers are found, just returns the full text.
    """
    spans = _find_section_spans(text)
    if not spans:
        return text

    highlighted_parts = []
    for i, (header, start) in enumerate(spans):
        end = spans[i + 1][1] if i + 1 < len(spans) else min(start + 1200, len(text))
        chunk = text[start:end].strip()
        if chunk:
            highlighted_parts.append(chunk)

    highlighted = "\n\n".join(highlighted_parts)

    return (
        "=== HIGH-SIGNAL SECTIONS (prioritize these) ===\n"
        f"{highlighted}\n\n"
        "=== FULL JD TEXT (for additional context) ===\n"
        f"{text}"
    )
