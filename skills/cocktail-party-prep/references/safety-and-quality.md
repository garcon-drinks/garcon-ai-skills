# Safety and quality rules

Load this reference for any task with perishable ingredients, refrigeration, transport, juice, egg, or a sensory-quality window.

## Source each safety constraint

An applicable authority instruction or product instruction must supply the safe window, storage state, and any temperature or handling requirement used by the schedule.

Apply every controlling constraint when product and authority instructions both cover the task. A conflict with no supplied resolution stops the affected task and its descendants.

Do not infer safety from alcohol content, sugar content, acidity, freezing, smell, taste, appearance, or another ingredient's label.

Unknown time or temperature history remains unknown. Planned refrigeration proves only that capacity was reserved.

## Use official boundaries narrowly

[FDA juice safety](https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-juice-safety) establishes contamination risk for fresh-squeezed or untreated juice. It does not provide one safe storage window for every fresh cocktail juice.

[FoodSafety.gov party food safety](https://www.foodsafety.gov/blog/dont-let-end-zone-become-danger-zone-your-guide-hosting-penalty-free-super-bowl-party) supplies consumer cold-holding and room-temperature limits for covered perishable foods. Apply those values only when the item and event conditions fall within that guidance.

[FDA egg safety for beverages](https://www.fda.gov/food/retail-food-industryregulatory-assistance-training/assuring-safety-eggs-and-menu-and-deli-items-made-raw-shell-eggs) requires pasteurized eggs or egg products for uncooked egg-fortified beverages. An unknown egg product state stops the task.

[FoodKeeper](https://www.foodsafety.gov/keep-food-safe/foodkeeper-app) is a maintained starting point for product-specific storage guidance. Record the exact product entry and access date when using it.

Jurisdiction-specific rules and venue policies remain separate inputs. General US consumer guidance does not establish local legal compliance.

## Keep quality separate

A quality window is the host's or recipe owner's chosen maximum time between component completion and consumption for sensory reasons.

Label it `QUALITY ONLY`, cite its owner, and show the planned elapsed time. An exceeded or undecided quality window creates `QUALITY REVIEW`; it does not create a food-safety conclusion.

Safety compliance never resolves a sensory preference. A passing quality window never resolves a safety gap.

## Propagate a stop

Stop the affected task when any required value below is unknown.

| Missing value | Propagation |
|---|---|
| Safe window | Task and all descendants stay unresolved |
| Required refrigeration or transport state | Every task relying on that state stays unresolved |
| Applicable product identity | Product-specific instruction cannot be transferred from another item |
| Time or temperature history | The schedule cannot certify prior handling |
| Pasteurized status for an uncooked egg beverage | Preparation task stays unresolved |

Independent tasks can remain scheduled, but the packet cannot receive a ready status while any required task is unresolved.
