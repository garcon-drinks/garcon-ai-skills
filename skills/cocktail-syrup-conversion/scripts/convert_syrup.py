#!/usr/bin/env python3
"""Convert pure sucrose syrup strength while preserving sucrose mass."""

from __future__ import annotations

import argparse
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
import json
from pathlib import Path
from typing import Any


ALLOWED_COMPOSITION = "pure_sucrose_water"


class InputError(ValueError):
    """Raised when the exact mass-conversion contract is not satisfied."""


def as_decimal(value: Any, field: str) -> Decimal:
    try:
        result = Decimal(str(value))
    except (InvalidOperation, TypeError, ValueError) as exc:
        raise InputError(f"{field} must be a decimal number") from exc
    if not result.is_finite():
        raise InputError(f"{field} must be finite")
    return result


def validate_syrup(record: dict[str, Any], name: str) -> dict[str, Decimal | str]:
    if record.get("composition") != ALLOWED_COMPOSITION:
        raise InputError(
            f"{name}.composition must be {ALLOWED_COMPOSITION}"
        )

    ratio = record.get("mass_ratio")
    has_fraction = "sugar_fraction" in record
    if isinstance(ratio, dict) and has_fraction:
        raise InputError(f"{name} must use mass_ratio or sugar_fraction, not both")
    if isinstance(ratio, dict):
        sugar_parts = as_decimal(ratio.get("sugar_parts"), f"{name}.mass_ratio.sugar_parts")
        water_parts = as_decimal(ratio.get("water_parts"), f"{name}.mass_ratio.water_parts")
        if sugar_parts <= 0 or water_parts <= 0:
            raise InputError(f"{name}.mass_ratio parts must be greater than 0")
        fraction = sugar_parts / (sugar_parts + water_parts)
        return {
            "basis": "mass_ratio",
            "fraction": fraction,
            "sugar_parts": sugar_parts,
            "total_parts": sugar_parts + water_parts,
        }
    if ratio is not None:
        raise InputError(f"{name}.mass_ratio must be an object")
    if not has_fraction:
        raise InputError(f"{name} requires mass_ratio or sugar_fraction")

    fraction = as_decimal(record.get("sugar_fraction"), f"{name}.sugar_fraction")
    if fraction <= 0 or fraction >= 1:
        raise InputError(f"{name}.sugar_fraction must be greater than 0 and less than 1")
    return {"basis": "mass_fraction", "fraction": fraction}


def quantize(value: Decimal, increment: Decimal) -> Decimal:
    units = (value / increment).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
    return units * increment


def convert(payload: dict[str, Any]) -> dict[str, str]:
    original = payload.get("original")
    replacement = payload.get("replacement")
    if not isinstance(original, dict) or not isinstance(replacement, dict):
        raise InputError("original and replacement must be objects")

    original_basis = validate_syrup(original, "original")
    replacement_basis = validate_syrup(replacement, "replacement")
    original_mass = as_decimal(original.get("mass_g"), "original.mass_g")
    if original_mass <= 0:
        raise InputError("original.mass_g must be greater than 0")

    increment = as_decimal(payload.get("rounding_g", "0.1"), "rounding_g")
    if increment <= 0:
        raise InputError("rounding_g must be greater than 0")

    if original_basis["basis"] == "mass_ratio":
        sugar_mass = (
            original_mass
            * original_basis["sugar_parts"]
            / original_basis["total_parts"]
        )
    else:
        sugar_mass = original_mass * original_basis["fraction"]

    if replacement_basis["basis"] == "mass_ratio":
        replacement_mass = (
            sugar_mass
            * replacement_basis["total_parts"]
            / replacement_basis["sugar_parts"]
        )
    else:
        replacement_mass = sugar_mass / replacement_basis["fraction"]
    original_water = original_mass - sugar_mass
    replacement_water = replacement_mass - sugar_mass
    water_correction = original_water - replacement_water

    if water_correction > 0:
        correction = "add_independent_water"
    elif water_correction < 0:
        correction = "remove_independent_water"
    else:
        correction = "no_water_correction"

    values = {
        "status": "EXACT_MASS_CONVERSION",
        "original_sugar_fraction": str(original_basis["fraction"]),
        "replacement_sugar_fraction": str(replacement_basis["fraction"]),
        "original_sugar_g": str(sugar_mass),
        "replacement_mass_g": str(replacement_mass),
        "original_water_g": str(original_water),
        "replacement_water_g": str(replacement_water),
        "water_correction_g": str(water_correction),
        "water_correction_action": correction,
        "rounded_replacement_mass_g": str(quantize(replacement_mass, increment)),
        "rounded_water_correction_g": str(quantize(water_correction, increment)),
        "rounding_g": str(increment),
    }
    return values


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True, type=Path)
    args = parser.parse_args()

    try:
        payload = json.loads(args.input.read_text(encoding="utf-8"))
        result = convert(payload)
    except (InputError, json.JSONDecodeError, OSError) as exc:
        print(json.dumps({"status": "STOPPED", "error": str(exc)}, indent=2))
        return 2

    print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
