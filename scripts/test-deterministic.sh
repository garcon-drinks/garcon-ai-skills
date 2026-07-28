#!/usr/bin/env bash

set -euo pipefail

export PYTHONDONTWRITEBYTECODE=1

python3 skills/cocktail-cost-per-serve/tests/test_cost.py
python3 skills/cocktail-recipe-scaling/tests/test_scale.py
python3 skills/cocktail-syrup-conversion/tests/test_convert_syrup.py
python3 skills/home-bar-inventory-audit/tests/test_audit.py
python3 skills/party-drink-planner/tests/test_calculate.py
node --test skills/home-bar-restocking/tests/calculator.test.mjs
