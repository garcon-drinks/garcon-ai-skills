import importlib.util
import json
import unittest
from pathlib import Path


PACKAGE = Path(__file__).parents[1]
SCRIPT = PACKAGE / "scripts" / "cost.py"
SPEC = importlib.util.spec_from_file_location("cocktail_cost", SCRIPT)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC.loader is not None
SPEC.loader.exec_module(MODULE)


def fixture(name):
    return json.loads((Path(__file__).parent / "fixtures" / name).read_text())


class CostTests(unittest.TestCase):
    def test_complete_cost_reconciles(self):
        result = MODULE.calculate(fixture("success.json"))

        self.assertEqual(result["review_state"], "COMPLETE COST RANGE")
        self.assertEqual(result["missing_costs"], [])
        self.assertEqual(result["recipe_total_low"], result["per_serve_low"])
        self.assertGreater(
            float(result["recipe_total_high"]),
            float(result["recipe_total_low"]),
        )

    def test_missing_cost_blocks_total(self):
        result = MODULE.calculate(fixture("edge.json"))

        self.assertEqual(result["review_state"], "INCOMPLETE COST SHEET")
        self.assertEqual(result["missing_costs"], ["mint garnish"])
        self.assertIsNone(result["recipe_total_low"])
        self.assertIsNone(result["per_serve_high"])
        self.assertGreater(float(result["known_subtotal_low"]), 0)

    def test_incompatible_count_and_volume_units_fail(self):
        payload = fixture("success.json")
        payload["ingredients"][2]["cost_basis"]["basis_unit"] = "ml"

        with self.assertRaisesRegex(MODULE.InputError, "incompatible"):
            MODULE.calculate(payload)

    def test_high_cost_cannot_be_below_low(self):
        payload = fixture("success.json")
        payload["ingredients"][0]["cost_basis"]["cost_high"] = 20

        with self.assertRaisesRegex(MODULE.InputError, "cannot be below"):
            MODULE.calculate(payload)


if __name__ == "__main__":
    unittest.main()
