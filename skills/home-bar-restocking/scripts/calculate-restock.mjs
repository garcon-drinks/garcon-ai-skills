import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const REQUIRED_DEMAND_TYPES = new Set([
  "actual_history",
  "approved_forecast",
  "user_scenario",
]);
const AVAILABILITY_STATES = new Set([
  "confirmed",
  "unknown",
  "unavailable",
]);

function readInput() {
  const source = process.argv[2]
    ? readFileSync(process.argv[2], "utf8")
    : readFileSync(0, "utf8");
  return JSON.parse(source);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function isNonNegativeNumber(value) {
  return isFiniteNumber(value) && value >= 0;
}

function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

function isIsoDate(value) {
  if (!isNonEmptyString(value) || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf())
    && parsed.toISOString().slice(0, 10) === value;
}

function rounded(value) {
  return Number(value.toFixed(6));
}

function addError(errors, field, code, message) {
  errors.push({ field, code, message });
}

function validateItem(item, index, input, errors, ids) {
  const base = `items[${index}]`;
  if (item === null || typeof item !== "object" || Array.isArray(item)) {
    addError(errors, base, "invalid_item", "Item must be an object.");
    return;
  }

  if (!isNonEmptyString(item.id)) {
    addError(errors, `${base}.id`, "missing_id", "Item ID is required.");
  } else if (ids.has(item.id)) {
    addError(errors, `${base}.id`, "duplicate_id", "Item ID must be unique.");
  } else {
    ids.add(item.id);
  }

  for (const field of ["name", "unit"]) {
    if (!isNonEmptyString(item[field])) {
      addError(
        errors,
        `${base}.${field}`,
        `missing_${field}`,
        `${field} is required.`,
      );
    }
  }

  const demand = item.demand_basis;
  if (demand === null || typeof demand !== "object" || Array.isArray(demand)) {
    addError(
      errors,
      `${base}.demand_basis`,
      "missing_demand_basis",
      "Demand basis is required.",
    );
  } else {
    if (!REQUIRED_DEMAND_TYPES.has(demand.type)) {
      addError(
        errors,
        `${base}.demand_basis.type`,
        "invalid_demand_type",
        "Demand type must be actual_history, approved_forecast, or user_scenario.",
      );
    }
    if (!isNonNegativeNumber(demand.rate_per_day)) {
      addError(
        errors,
        `${base}.demand_basis.rate_per_day`,
        "missing_demand_rate",
        "A non-negative daily demand rate is required.",
      );
    }
    if (!isNonEmptyString(demand.source)) {
      addError(
        errors,
        `${base}.demand_basis.source`,
        "missing_demand_source",
        "Demand source is required.",
      );
    }
    if (!isIsoDate(demand.as_of)) {
      addError(
        errors,
        `${base}.demand_basis.as_of`,
        "missing_demand_date",
        "Demand evidence date must use YYYY-MM-DD.",
      );
    }
    if (!isNonEmptyString(demand.confidence_label)) {
      addError(
        errors,
        `${base}.demand_basis.confidence_label`,
        "missing_confidence_label",
        "A user-provided confidence label is required.",
      );
    }
    if (demand.approved_by_user !== true) {
      addError(
        errors,
        `${base}.demand_basis.approved_by_user`,
        "unapproved_demand_basis",
        "The user must approve the demand basis before calculation.",
      );
    }
  }

  const numericFields = [
    ["review_period_days", true],
    ["lead_time_days", false],
    ["target_buffer_units", false],
    ["usable_on_hand_units", false],
    ["confirmed_inbound_units", false],
    ["package_size_units", true],
  ];

  for (const [field, positive] of numericFields) {
    const valid = positive
      ? isFiniteNumber(item[field]) && item[field] > 0
      : isNonNegativeNumber(item[field]);
    if (!valid) {
      addError(
        errors,
        `${base}.${field}`,
        `missing_${field}`,
        `${field} must be ${positive ? "positive" : "non-negative"}.`,
      );
    }
  }

  const dateFields = [
    "on_hand_reconciled_as_of",
  ];
  for (const field of dateFields) {
    if (!isIsoDate(item[field])) {
      addError(
        errors,
        `${base}.${field}`,
        `missing_${field}`,
        `${field} must use YYYY-MM-DD.`,
      );
    }
  }

  const sourceFields = [
    "target_buffer_source",
    "inbound_source",
    "package_size_source",
    "minimum_packages_source",
    "order_multiple_source",
    "availability_source",
  ];
  for (const field of sourceFields) {
    if (!isNonEmptyString(item[field])) {
      addError(
        errors,
        `${base}.${field}`,
        `missing_${field}`,
        `${field} is required.`,
      );
    }
  }

  if (item.target_buffer_approved !== true) {
    addError(
      errors,
      `${base}.target_buffer_approved`,
      "unapproved_target_buffer",
      "The user must approve the target buffer, including an explicit zero.",
    );
  }
  if (item.inbound_confirmed !== true) {
    addError(
      errors,
      `${base}.inbound_confirmed`,
      "unconfirmed_inbound",
      "Inbound supply must be confirmed, including an explicit zero.",
    );
  }

  if (!isNonNegativeInteger(item.minimum_packages)) {
    addError(
      errors,
      `${base}.minimum_packages`,
      "missing_minimum_packages",
      "minimum_packages must be a non-negative integer.",
    );
  }
  if (!Number.isInteger(item.order_multiple_packages)
      || item.order_multiple_packages <= 0) {
    addError(
      errors,
      `${base}.order_multiple_packages`,
      "missing_order_multiple",
      "order_multiple_packages must be a positive integer.",
    );
  }

  if (item.maximum_packages !== null
      && !isNonNegativeInteger(item.maximum_packages)) {
    addError(
      errors,
      `${base}.maximum_packages`,
      "invalid_maximum_packages",
      "maximum_packages must be null or a non-negative integer.",
    );
  }

  if (isNonNegativeInteger(item.maximum_packages)) {
    if (!isNonEmptyString(item.maximum_packages_source)) {
      addError(
        errors,
        `${base}.maximum_packages_source`,
        "missing_maximum_source",
        "A numeric maximum requires a source.",
      );
    }
    if (isNonNegativeInteger(item.minimum_packages)
        && item.maximum_packages < item.minimum_packages) {
      addError(
        errors,
        `${base}.maximum_packages`,
        "maximum_below_minimum",
        "maximum_packages cannot be below minimum_packages.",
      );
    }
    if (Number.isInteger(item.order_multiple_packages)
        && item.order_multiple_packages > 0
        && item.maximum_packages % item.order_multiple_packages !== 0) {
      addError(
        errors,
        `${base}.maximum_packages`,
        "maximum_breaks_order_multiple",
        "maximum_packages must align with order_multiple_packages.",
      );
    }
  }

  if (!AVAILABILITY_STATES.has(item.availability)) {
    addError(
      errors,
      `${base}.availability`,
      "missing_availability",
      "Availability must be confirmed, unknown, or unavailable.",
    );
  }

  if (item.price_per_package !== null
      && !isNonNegativeNumber(item.price_per_package)) {
    addError(
      errors,
      `${base}.price_per_package`,
      "invalid_price",
      "price_per_package must be null or non-negative.",
    );
  }
  if (isNonNegativeNumber(item.price_per_package)
      && !isNonEmptyString(item.price_source)) {
    addError(
      errors,
      `${base}.price_source`,
      "missing_price_source",
      "A numeric price requires a dated source.",
    );
  }
  if (input.budget !== null && !isNonNegativeNumber(item.price_per_package)) {
    addError(
      errors,
      `${base}.price_per_package`,
      "price_required_for_budget",
      "A declared budget requires every item price.",
    );
  }

  if (item.storage_slots_per_package !== null
      && !isNonNegativeNumber(item.storage_slots_per_package)) {
    addError(
      errors,
      `${base}.storage_slots_per_package`,
      "invalid_storage_slots",
      "storage_slots_per_package must be null or non-negative.",
    );
  }
  if (input.storage_slots_available !== null
      && !isNonNegativeNumber(item.storage_slots_per_package)) {
    addError(
      errors,
      `${base}.storage_slots_per_package`,
      "slots_required_for_storage_limit",
      "A storage limit requires slots per package for every item.",
    );
  }
}

function validate(input) {
  const errors = [];
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    addError(errors, "$", "invalid_input", "Input must be a JSON object.");
    return errors;
  }

  if (!isIsoDate(input.review_date)) {
    addError(
      errors,
      "review_date",
      "missing_review_date",
      "review_date must use YYYY-MM-DD.",
    );
  }

  if (input.currency !== null && !isNonEmptyString(input.currency)) {
    addError(
      errors,
      "currency",
      "invalid_currency",
      "currency must be null or a non-empty string.",
    );
  }
  if (input.budget !== null && !isNonNegativeNumber(input.budget)) {
    addError(
      errors,
      "budget",
      "invalid_budget",
      "budget must be null or non-negative.",
    );
  }
  if (isNonNegativeNumber(input.budget) && !isNonEmptyString(input.currency)) {
    addError(
      errors,
      "currency",
      "currency_required_for_budget",
      "A declared budget requires currency.",
    );
  }
  if (input.storage_slots_available !== null
      && !isNonNegativeNumber(input.storage_slots_available)) {
    addError(
      errors,
      "storage_slots_available",
      "invalid_storage_limit",
      "storage_slots_available must be null or non-negative.",
    );
  }

  if (!Array.isArray(input.items) || input.items.length === 0) {
    addError(
      errors,
      "items",
      "missing_items",
      "At least one item is required.",
    );
    return errors;
  }

  const ids = new Set();
  input.items.forEach((item, index) => {
    validateItem(item, index, input, errors, ids);
  });
  return errors;
}

function calculateItem(item) {
  const horizonDays = item.review_period_days + item.lead_time_days;
  const forecastDemand = item.demand_basis.rate_per_day * horizonDays;
  const targetMaximum = forecastDemand + item.target_buffer_units;
  const projectedUsable = item.usable_on_hand_units
    + item.confirmed_inbound_units;
  const rawReplenishment = Math.max(0, targetMaximum - projectedUsable);
  const basePackages = rawReplenishment === 0
    ? 0
    : Math.ceil(rawReplenishment / item.package_size_units);
  const minimumAdjusted = rawReplenishment === 0
    ? 0
    : Math.max(basePackages, item.minimum_packages);
  const roundedPackages = rawReplenishment === 0
    ? 0
    : Math.ceil(minimumAdjusted / item.order_multiple_packages)
      * item.order_multiple_packages;
  const cappedPackages = item.maximum_packages === null
    ? roundedPackages
    : Math.min(roundedPackages, item.maximum_packages);
  const availabilityConfirmed = item.availability === "confirmed";
  const finalPackages = availabilityConfirmed ? cappedPackages : null;

  let status = "reviewed_quantity";
  if (!availabilityConfirmed) {
    status = "insufficient_data";
  } else if (rawReplenishment === 0) {
    status = "no_purchase";
  } else if (cappedPackages < roundedPackages) {
    status = "reduced_quantity";
  }

  const inventoryAfterOrder = finalPackages === null
    ? null
    : projectedUsable + finalPackages * item.package_size_units;
  const lineCost = finalPackages === null || item.price_per_package === null
    ? null
    : finalPackages * item.price_per_package;
  const storageSlots = finalPackages === null
    || item.storage_slots_per_package === null
    ? null
    : finalPackages * item.storage_slots_per_package;
  const unresolved = [];
  if (!availabilityConfirmed) {
    unresolved.push(
      `Availability is ${item.availability}; confirm an available package before final review.`,
    );
  }

  return {
    id: item.id,
    name: item.name,
    unit: item.unit,
    status,
    demand_basis: item.demand_basis,
    formula: {
      review_period_days: item.review_period_days,
      lead_time_days: item.lead_time_days,
      demand_horizon_days: rounded(horizonDays),
      forecast_demand_units: rounded(forecastDemand),
      target_buffer_units: rounded(item.target_buffer_units),
      target_maximum_units: rounded(targetMaximum),
      usable_on_hand_units: rounded(item.usable_on_hand_units),
      confirmed_inbound_units: rounded(item.confirmed_inbound_units),
      projected_usable_units: rounded(projectedUsable),
      raw_replenishment_units: rounded(rawReplenishment),
      package_size_units: rounded(item.package_size_units),
      base_packages: basePackages,
      minimum_packages: item.minimum_packages,
      order_multiple_packages: item.order_multiple_packages,
      rounded_packages: roundedPackages,
      rounding_overage_units: rounded(
        Math.max(0, roundedPackages * item.package_size_units - rawReplenishment),
      ),
      maximum_packages: item.maximum_packages,
      final_packages: finalPackages,
      inventory_after_order_units: inventoryAfterOrder === null
        ? null
        : rounded(inventoryAfterOrder),
      shortfall_vs_target_units: inventoryAfterOrder === null
        ? null
        : rounded(Math.max(0, targetMaximum - inventoryAfterOrder)),
    },
    evidence: {
      target_buffer_source: item.target_buffer_source,
      target_buffer_approved: item.target_buffer_approved,
      on_hand_reconciled_as_of: item.on_hand_reconciled_as_of,
      inbound_source: item.inbound_source,
      inbound_confirmed: item.inbound_confirmed,
      package_size_source: item.package_size_source,
      minimum_packages_source: item.minimum_packages_source,
      order_multiple_source: item.order_multiple_source,
      maximum_packages_source: item.maximum_packages_source,
      availability: item.availability,
      availability_source: item.availability_source,
      price_source: item.price_source,
    },
    final_packages: finalPackages,
    price_per_package: item.price_per_package,
    line_cost: lineCost === null ? null : rounded(lineCost),
    storage_slots: storageSlots === null ? null : rounded(storageSlots),
    unresolved,
  };
}

function calculate(input) {
  const items = input.items.map(calculateItem);
  const unresolved = items.flatMap((item) =>
    item.unresolved.map((message) => ({ item_id: item.id, message })));
  const knownCosts = items
    .map((item) => item.line_cost)
    .filter((value) => value !== null);
  const totalKnownCost = rounded(
    knownCosts.reduce((sum, value) => sum + value, 0),
  );
  const knownSlots = items
    .map((item) => item.storage_slots)
    .filter((value) => value !== null);
  const totalStorageSlots = rounded(
    knownSlots.reduce((sum, value) => sum + value, 0),
  );

  const budgetStatus = input.budget === null
    ? "not_applied"
    : totalKnownCost <= input.budget
      ? "within_limit"
      : "exceeded";
  const storageStatus = input.storage_slots_available === null
    ? "not_applied"
    : totalStorageSlots <= input.storage_slots_available
      ? "within_limit"
      : "exceeded";
  const hasInsufficientItem = items.some(
    (item) => item.status === "insufficient_data",
  );
  const hasConstraintConflict = budgetStatus === "exceeded"
    || storageStatus === "exceeded";

  if (budgetStatus === "exceeded") {
    unresolved.push({
      constraint: "budget",
      message: `Calculated cost exceeds the declared budget by ${rounded(
        totalKnownCost - input.budget,
      )} ${input.currency}; user allocation is required.`,
    });
  }
  if (storageStatus === "exceeded") {
    unresolved.push({
      constraint: "storage",
      message: `Calculated packages exceed available storage by ${rounded(
        totalStorageSlots - input.storage_slots_available,
      )} slots; user allocation is required.`,
    });
  }

  let status = "ready_for_human_review";
  if (hasInsufficientItem) {
    status = "insufficient_data";
  } else if (hasConstraintConflict) {
    status = "constraint_conflict";
  }

  const inputHash = createHash("sha256")
    .update(JSON.stringify(input))
    .digest("hex");

  return {
    status,
    review_date: input.review_date,
    input_sha256: inputHash,
    formula_version: "periodic-order-up-to-v1",
    items,
    constraints: {
      budget: {
        currency: input.currency,
        limit: input.budget,
        total_known_cost: totalKnownCost,
        status: budgetStatus,
        overage: budgetStatus === "exceeded"
          ? rounded(totalKnownCost - input.budget)
          : 0,
      },
      storage: {
        slots_available: input.storage_slots_available,
        slots_required: totalStorageSlots,
        status: storageStatus,
        overage: storageStatus === "exceeded"
          ? rounded(totalStorageSlots - input.storage_slots_available)
          : 0,
      },
    },
    shopping_list: items.map((item) => ({
      id: item.id,
      name: item.name,
      status: item.status,
      packages: item.final_packages,
      package_size_units: item.formula.package_size_units,
      unit: item.unit,
      line_cost: item.line_cost,
      shortfall_vs_target_units: item.formula.shortfall_vs_target_units,
    })),
    unresolved,
    review_required: true,
    external_action: "not_performed",
  };
}

try {
  const input = readInput();
  const inputHash = createHash("sha256")
    .update(JSON.stringify(input))
    .digest("hex");
  const errors = validate(input);
  if (errors.length > 0) {
    process.stdout.write(`${JSON.stringify({
      status: "insufficient_data",
      input_sha256: inputHash,
      errors,
      review_required: true,
      external_action: "not_performed",
    }, null, 2)}\n`);
    process.exitCode = 2;
  } else {
    process.stdout.write(`${JSON.stringify(calculate(input), null, 2)}\n`);
  }
} catch (error) {
  process.stdout.write(`${JSON.stringify({
    status: "insufficient_data",
    errors: [{
      field: "$",
      code: "invalid_json",
      message: error.message,
    }],
    review_required: true,
    external_action: "not_performed",
  }, null, 2)}\n`);
  process.exitCode = 2;
}
