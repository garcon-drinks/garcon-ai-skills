import importlib.util
from decimal import Decimal
from pathlib import Path
import unittest


SCRIPT = Path(__file__).parents[1] / "scripts" / "convert_syrup.py"
SPEC = importlib.util.spec_from_file_location("convert_syrup", SCRIPT)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC.loader is not None
SPEC.loader.exec_module(MODULE)


def ratio_payload(original_ratio, replacement_ratio, mass="30", rounding="0.1"):
    return {
        "original": {
            "composition": "pure_sucrose_water",
            "mass_g": mass,
            "mass_ratio": {
                "sugar_parts": original_ratio[0],
                "water_parts": original_ratio[1],
            },
        },
        "replacement": {
            "composition": "pure_sucrose_water",
            "mass_ratio": {
                "sugar_parts": replacement_ratio[0],
                "water_parts": replacement_ratio[1],
            },
        },
        "rounding_g": rounding,
    }


class ConvertSyrupTests(unittest.TestCase):
    def test_one_to_one_to_two_to_one(self):
        result = MODULE.convert(ratio_payload(("1", "1"), ("2", "1")))
        self.assertEqual(Decimal(result["replacement_mass_g"]), Decimal("22.5"))
        self.assertEqual(result["rounded_replacement_mass_g"], "22.5")
        self.assertEqual(result["rounded_water_correction_g"], "7.5")
        self.assertEqual(result["water_correction_action"], "add_independent_water")

    def test_two_to_one_to_one_to_one(self):
        result = MODULE.convert(
            ratio_payload(("2", "1"), ("1", "1"), mass="22.5")
        )
        self.assertEqual(result["replacement_mass_g"], "30.0")
        self.assertEqual(result["rounded_replacement_mass_g"], "30.0")
        self.assertEqual(result["rounded_water_correction_g"], "-7.5")
        self.assertEqual(result["water_correction_action"], "remove_independent_water")

    def test_equal_strength_needs_no_correction(self):
        result = MODULE.convert(ratio_payload(("1", "1"), ("1", "1")))
        self.assertEqual(Decimal(result["water_correction_g"]), Decimal("0"))
        self.assertEqual(result["water_correction_action"], "no_water_correction")

    def test_mixed_composition_is_rejected(self):
        record = ratio_payload(("1", "1"), ("3", "2"))
        record["replacement"]["composition"] = "honey_water"
        with self.assertRaises(MODULE.InputError):
            MODULE.convert(record)

    def test_invalid_fraction_is_rejected(self):
        record = ratio_payload(("1", "1"), ("1", "1"))
        record["replacement"].pop("mass_ratio")
        record["replacement"]["sugar_fraction"] = "1"
        with self.assertRaises(MODULE.InputError):
            MODULE.convert(record)

    def test_measured_fraction_is_supported(self):
        record = ratio_payload(("1", "1"), ("1", "1"))
        record["replacement"].pop("mass_ratio")
        record["replacement"]["sugar_fraction"] = "0.625"
        result = MODULE.convert(record)
        self.assertEqual(Decimal(result["replacement_mass_g"]), Decimal("24"))


if __name__ == "__main__":
    unittest.main()
