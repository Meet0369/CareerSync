"""
Careers beyond technology, one module per broad field.

Each module exports CAREERS (same shape as career_data.CAREERS) and EXTRAS
(same shape as career_extras.CAREER_EXTRAS). They are merged into the main
dataset by career_data and career_extras.
"""

import importlib
import os

FIELD_MODULES = [
    "finance_commerce",
    "business_management",
    "healthcare_clinical",
    "healthcare_science",
    "core_engineering",
    "design_creative",
    "media_education",
    "law_hospitality",
]

FIELD_CAREERS: list[dict] = []
FIELD_EXTRAS: dict[str, dict] = {}

# The authoring validator loads one module at a time and sets this to skip the rest
_SKIP = os.environ.get("CAREERSYNC_SKIP_FIELD_MODULES") == "1"

for _name in [] if _SKIP else FIELD_MODULES:
    try:
        _module = importlib.import_module(f"{__name__}.{_name}")
    except ModuleNotFoundError as exc:
        # Only tolerate the field module itself being absent (e.g. mid-authoring)
        if exc.name != f"{__name__}.{_name}":
            raise
        continue
    FIELD_CAREERS.extend(_module.CAREERS)
    FIELD_EXTRAS.update(_module.EXTRAS)
