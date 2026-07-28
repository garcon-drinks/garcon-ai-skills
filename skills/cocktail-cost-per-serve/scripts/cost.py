#!/usr/bin/env python3
"""Calculate ingredient and per-serve cost ranges."""

from __future__ import annotations

import json
import sys
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from pathlib import Path
from typing import Any


OZ_TO_ML = Decimal("29.57353")


class InputError(ValueError):
    """Raised when input violates the costing contract."""


def _decimal(value: Any, field: str, *, positive: bool = False) -> Decimal:
    if isinstance(value, bool) or not isinstance(value, (int, float, str)):
        raise InputError(f"{field} must be a number")
    try:
        number = Decimal(str(value))
    except InvalidOperation as error:
        raise InputError(f"{field} must be a number") from error
    if not number.is_finite():
        raise InputError(f"{field} must be finite")
    if positive and number <= 0:
        raise InputError(f"{field} must be positive")
    if not positive and number < 0:
        raise InputError(f"{field} cannot be negative")
    return number


def _normalize(amount: Decimal, unit: str) -> tuple[Decimal, str]:
    cleaned = unit.strip().lower()
    if cleaned == "oz":
        return amount * OZ_TO_ML, "ml"
    if cleaned == "ml":
        return amount, "ml"
    return amount, cleaned


def _money(value: Decimal) -> str:
    return format(value.quantize(Decimal("0.0001"), rounding=ROUND_HALF_UP), "f")


def calculate(data: dict[str, Any]) -> dict[str, Any]:
    name = data.get("recipe_name")
    currency = data.get("currency")
    assessment_date = data.get("assessment_date")
    if not isinstance(name, str) or not name.strip():
        raise InputError("recipe_name must be non-empty")
    if not isinstance(currency, str) or not currency.strip():
        raise InputError("currency must be non-empty")
    if not isinstance(assessment_date, str) or not assessment_date.strip():
        raise InputError("assessment_date must be non-empty")
    servings = _decimal(data.get("servings"), "servings", positive=True)

    ingredients = data.get("ingredients")
    if not isinstance(ingredients, list) or not ingredients:
        raise InputError("ingredients must be a non-empty list")

    seen: set[str] = set()
    results: list[dict[str, Any]] = []
    missing: list[str] = []
    known_low = Decimal("0")
    known_high = Decimal("0")

    for index, ingredient in enumerate(ingredients):
        if not isinstance(ingredient, dict):
            raise InputError(f"ingredients[{index}] must be an object")
        item_name = ingredient.get("name")
        recipe_unit = ingredient.get("recipe_unit")
        if not isinstance(item_name, str) or not item_name.strip():
            raise InputError(f"ingredients[{index}].name must be non-empty")
        item_name = item_name.strip()
        if item_name in seen:
            raise InputError(f"duplicate ingredient name: {item_name}")
        seen.add(item_name)
        if not isinstance(recipe_unit, str) or not recipe_unit.strip():
            raise InputError(f"{item_name}.recipe_unit must be non-empty")
        recipe_amount = _decimal(
            ingredient.get("recipe_amount"),
            f"{item_name}.recipe_amount",
        )

        basis = ingredient.get("cost_basis")
        if basis is None:
            missing.append(item_name)
            results.append(
                {
                    "name": item_name,
                    "recipe_amount": str(recipe_amount),
                    "recipe_unit": recipe_unit.strip(),
                    "status": "missing_cost",
                    "cost_low": None,
                    "cost_high": None,
                }
            )
            continue
        if not isinstance(basis, dict):
            raise InputError(f"{item_name}.cost_basis must be an object or null")

        basis_unit = basis.get("basis_unit")
        source = basis.get("source")
        if not isinstance(basis_unit, str) or not basis_unit.strip():
            raise InputError(f"{item_name}.basis_unit must be non-empty")
        if not isinstance(source, str) or not source.strip():
            raise InputError(f"{item_name}.source must be non-empty")

        basis_amount = _decimal(
            basis.get("basis_amount"),
            f"{item_name}.basis_amount",
            positive=True,
        )
        cost_low = _decimal(basis.get("cost_low"), f"{item_name}.cost_low")
        cost_high = _decimal(basis.get("cost_high"), f"{item_name}.cost_high")
        if cost_high < cost_low:
            raise InputError(f"{item_name}.cost_high cannot be below cost_low")

        normalized_recipe, recipe_basis_unit = _normalize(
            recipe_amount, recipe_unit
        )
        normalized_basis, normalized_basis_unit = _normalize(
            basis_amount, basis_unit
        )
        if recipe_basis_unit != normalized_basis_unit:
            raise InputError(f"{item_name} recipe and basis units are incompatible")

        fraction = normalized_recipe / normalized_basis
        line_low = fraction * cost_low
        line_high = fraction * cost_high
        known_low += line_low
        known_high += line_high
        results.append(
            {
                "name": item_name,
                "recipe_amount": str(recipe_amount),
                "recipe_unit": recipe_unit.strip(),
                "basis_amount": str(basis_amount),
                "basis_unit": basis_unit.strip(),
                "source": source.strip(),
                "consumed_fraction": str(
                    fraction.quantize(Decimal("0.000001"), rounding=ROUND_HALF_UP)
                ),
                "cost_low": _money(line_low),
                "cost_high": _money(line_high),
                "status": "priced",
            }
        )

    complete = not missing
    return {
        "recipe_name": name.strip(),
        "currency": currency.strip(),
        "assessment_date": assessment_date.strip(),
        "servings": str(servings),
        "ingredients": results,
        "known_subtotal_low": _money(known_low),
        "known_subtotal_high": _money(known_high),
        "missing_costs": missing,
        "recipe_total_low": _money(known_low) if complete else None,
        "recipe_total_high": _money(known_high) if complete else None,
        "per_serve_low": _money(known_low / servings) if complete else None,
        "per_serve_high": _money(known_high / servings) if complete else None,
        "review_state": "COMPLETE COST RANGE" if complete else "INCOMPLETE COST SHEET",
    }


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: cost.py /absolute/path/to/input.json", file=sys.stderr)
        return 2
    try:
        payload = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
        if not isinstance(payload, dict):
            raise InputError("input must be a JSON object")
        print(json.dumps(calculate(payload), indent=2, sort_keys=True))
    except (OSError, json.JSONDecodeError, InputError) as error:
        print(f"error: {error}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
