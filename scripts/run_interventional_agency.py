"""Reproduce the scalar Research V intervention benchmark using synthetic data."""

import argparse
import json
import math
import random

FACTORIAL = ((1, 1), (1, -1), (-1, 1), (-1, -1))
PASSIVE = ((1, 1),) * 4


def observations(design, intention, body, world, offset):
    return [intention + u * body + v * world + offset for u, v in design]


def verify_design():
    columns = list(zip(*[(1, u, v) for u, v in FACTORIAL]))
    gram = [[sum(a * b for a, b in zip(x, y)) for y in columns] for x in columns]
    assert gram == [[4, 0, 0], [0, 4, 0], [0, 0, 4]]
    first = observations(PASSIVE, 6, 3, 2, 0)
    assert first == observations(PASSIVE, 11, 0, 0, 0)
    values = observations(FACTORIAL, 6, 3, 2, 0)
    assert [sum(a * b for a, b in zip(values, c)) / 4 for c in columns] == [6, 3, 2]
    assert observations(FACTORIAL, 6, 3, 2, 4) == observations(FACTORIAL, 10, 3, 2, 0)


def evaluate(design, body, world, offset, sigma, trials, rng):
    intention = 0.6
    means = observations(design, intention, body, world, offset)
    bias = sum(means) / len(design) - intention
    squared_errors = []
    for _ in range(trials):
        estimate = sum(rng.gauss(mean, sigma) for mean in means) / len(design)
        squared_errors.append((estimate - intention) ** 2)
    return {
        "bias": round(bias, 8),
        "expected_rmse": math.hypot(bias, sigma / math.sqrt(len(design))),
        "monte_carlo_rmse": math.sqrt(math.fsum(squared_errors) / trials),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--trials", type=int, default=50000)
    parser.add_argument("--seed", type=int, default=4291)
    args = parser.parse_args()
    if args.trials < 1:
        parser.error("--trials must be positive")
    verify_design()
    scenarios = {
        "aligned_nuisance": (0.3, 0.2, 0.0),
        "canceling_nuisance": (0.3, -0.3, 0.0),
        "uncalibrated_sensor": (0.3, 0.2, 0.25),
        "passive_bias_cancellation": (0.3, 0.2, -0.5),
    }
    rng = random.Random(args.seed)
    sigma = 0.12
    results = {
        name: {
            "body": body,
            "world": world,
            "sensor_offset": offset,
            "passive": evaluate(PASSIVE, body, world, offset, sigma, args.trials, rng),
            "factorial": evaluate(FACTORIAL, body, world, offset, sigma, args.trials, rng),
        }
        for name, (body, world, offset) in scenarios.items()
    }
    print(json.dumps({"seed": args.seed, "trials": args.trials, "noise_sd": sigma,
                      "scenarios": results}, indent=2))


if __name__ == "__main__":
    main()
