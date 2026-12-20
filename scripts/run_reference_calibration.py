"""Compare analytic and simulated error for every feasible calibration allocation."""

import json
import math
import random

from run_interventional_agency import FACTORIAL, observations

BUDGET = 28
MOTION_SD = 0.12
REFERENCE_SD = 0.24
TRIALS = 20000
SEED = 6373


def evaluate(mismatch, rng):
    intention, offset = 0.6, 0.25
    cycle = observations(FACTORIAL, intention, 0.3, 0.2, offset)
    results = []
    for motion in range(4, BUDGET, 4):
        reference = BUDGET - motion
        expected = math.sqrt(MOTION_SD**2 / motion + REFERENCE_SD**2 / reference + mismatch**2)

        def squared_error(motion=motion, reference=reference):
            movement = sum(rng.gauss(mean, MOTION_SD) for mean in cycle * (motion // 4)) / motion
            calibration = sum(rng.gauss(offset + mismatch, REFERENCE_SD) for _ in range(reference)) / reference
            return (movement - calibration - intention) ** 2

        simulated = math.sqrt(math.fsum(squared_error() for _ in range(TRIALS)) / TRIALS)
        results.append({"motion": motion, "reference": reference, "expected": expected, "simulated": simulated})
    return {"mismatch": mismatch, "optimum": min(results, key=lambda row: row["expected"]), "allocations": results}


if __name__ == "__main__":
    rng = random.Random(SEED)
    print(json.dumps({"seed": SEED, "trials": TRIALS, "scenarios": [evaluate(0, rng), evaluate(0.1, rng)]}, indent=2))
