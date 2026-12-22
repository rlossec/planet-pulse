#!/usr/bin/env bash
# Runs every scenario script in filename order.
# Usage: database/scripts/scenarios/test.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SCRIPTS_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
source "$SCRIPTS_DIR/_common.sh"

SCENARIOS=()
for scenario in "$SCRIPT_DIR"/*.sh; do
    if [ "$(basename "$scenario")" = "test.sh" ]; then
        continue
    fi
    SCENARIOS+=("$scenario")
done

if [ ${#SCENARIOS[@]} -eq 0 ]; then
    echo "ERROR: No scenario scripts found in $SCRIPT_DIR." >&2
    exit 1
fi

for scenario in "${SCENARIOS[@]}"; do
    echo
    echo "========================================"
    echo "SCENARIO: $(basename "$scenario")"
    echo "========================================"
    bash "$scenario"
done
