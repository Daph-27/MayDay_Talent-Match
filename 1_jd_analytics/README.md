# JD Analytics (RADIX Talent Match — Phase 2, Feature 1)

Given a job description (PDF or DOCX), extract a structured list of the
skills and technologies it requires, mapped onto the 12 RADIX skill
categories, in the shared team output format.

## Setup

```bash
pip install -r requirements.txt
cp .env.example .env   # then paste in your ANTHROPIC_API_KEY
```

## Run

```bash
python app.py input/sample2.docx
# or specify a custom output path
python app.py input/sample1.pdf --output output/my_result.json
```

## How it works

1. **`services/document_loader.py`** — pulls raw text out of the PDF or
   DOCX (including table cells in DOCX, since bullet requirements
   sometimes live there).
2. **`services/section_extractor.py`** — scans for headers like "Key
   Responsibilities" and "What We're Looking For" and moves that text to
   the front of what gets sent to the LLM, since skill signal concentrates
   there. Full text is kept as fallback context, so nothing is lost.
3. **`services/llm_service.py`** — sends the prepared text to Claude with
   the prompt in `prompts/jd_extraction_prompt.txt`, which does the actual
   mapping onto the 12 RADIX categories (skill signal is often implied by
   responsibilities, not just named — this is why it's LLM-driven rather
   than keyword-matched).
4. **`services/post_processor.py`** — normalizes skill names/categories
   (`utils/normalizer.py`), dedupes near-identical skills, and computes
   summary counts.
5. **`models/validator.py`** — validates the result against the shared
   Pydantic schema (`models/schema.py`) before anything is written to disk,
   so a malformed LLM response fails loudly instead of silently corrupting
   the handoff to Roles 3/4/5.
6. **`services/exporter.py`** — writes the final JSON to `output/`.

## Output format

Matches the JD Analytics ↔ Resume Parsing shared contract:

```json
{
  "schema_version": "1.0",
  "source_type": "jd",
  "source_file": "microsoft_sde1.docx",
  "company": "Microsoft",
  "role": "Software Engineer I",
  "location": "Hyderabad, India",
  "experience_required": "0-2 years",
  "employment_type": null,
  "skills": [
    {
      "skill_name": "Java",
      "normalized_name": "java",
      "category_code": "COD",
      "importance": "required",
      "evidence": "build scalable backend services using Java",
      "confidence": "high"
    }
  ],
  "summary": { "total_skills": 6, "required_skills": 5, "preferred_skills": 1 }
}
```

See `tests/sample_outputs/sample2_extracted.json` for a full worked example.

## Handoff notes for Resume Parsing (#2)

- Reuse `models/schema.py`, `utils/normalizer.py`, `utils/constants.py`,
  and `models/validator.py` as-is — same shape, just set
  `"source_type": "resume"`.
- The prompt in `prompts/` is JD-specific in its section headers; you'll
  want a resume-flavored version (e.g. "Projects", "Experience",
  "Skills" sections instead), but `document_loader.py` needs no changes.
- `importance` defaults to `"required"`/`"preferred"` here; the shared
  contract allows `"demonstrated"`/`"unknown"` for resumes if that fits
  better — the schema already supports it.

## Tests

```bash
python -m pytest tests/ -v
```

Covers document loading (DOCX text + table extraction, missing files,
unsupported types) and normalization (aliasing, category fallback,
dedup/merge logic). The LLM call itself isn't unit-tested (no live API
calls in CI) — `app.py` is the place to smoke-test that against a real key.
