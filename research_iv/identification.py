"""Exact and simulated risk in a synthetic body versus environment experiment."""

import argparse
import json
import math
from pathlib import Path
import random
import statistics


RESULT_PATH = Path(__file__).resolve().parents[1] / "website" / "research-iv-identification.json"


def contrast_weight(polarity, noise):
    """Posterior weight on the contrast under a unit-variance Gaussian prior."""
    variance = 2 * polarity**2 + noise**2
    return 2 * polarity / variance if variance else 0.0


def robust_contrast_weight(lower, upper, noise):
    """Minimize worst-case risk over a known interval of probe polarities."""
    if not all(map(math.isfinite, (lower, upper, noise))) or lower > upper or noise < 0:
        raise ValueError("Supply an ordered finite interval and nonnegative finite noise")
    if lower <= 0 <= upper:
        return 0.0
    sign = 1 if lower > 0 else -1
    near, far = sorted((abs(lower), abs(upper)))
    return sign * min(contrast_weight(near, noise), 2 / (near + far))


def exact_risks(polarity, noise):
    """Expected squared error for estimating the latent body offset."""
    if not math.isfinite(polarity) or not math.isfinite(noise) or noise < 0:
        raise ValueError("Supply finite polarity and finite nonnegative noise")
    calibrated = contrast_weight(polarity, noise)
    nominal = contrast_weight(1.0, noise)

    def risk(weight):
        return (1 - weight * polarity)**2 / 2 + (weight * noise)**2 / 4

    return {"passive": 0.5, "calibrated": risk(calibrated), "nominal": risk(nominal)}


def simulate(polarity, noise, *, seed=4204, episodes=30_000):
    """Compare estimators on the same independent held-out synthetic episodes."""
    theoretical = exact_risks(polarity, noise)
    if episodes < 2:
        raise ValueError("At least two episodes are needed to estimate a standard error")
    calibrated = contrast_weight(polarity, noise)
    nominal = contrast_weight(1.0, noise)
    rng = random.Random(seed)
    losses = {name: [] for name in theoretical}
    for _ in range(episodes):
        body = rng.gauss(0, 1)
        world = rng.gauss(0, 1)
        passive = (body + world) / 2
        contrast = polarity * (body - world) + rng.gauss(0, noise)
        estimates = {
            "passive": passive,
            "calibrated": passive + calibrated * contrast / 2,
            "nominal": passive + nominal * contrast / 2,
        }
        for name, estimate in estimates.items():
            losses[name].append((estimate - body)**2)
    return {
        name: {
            "mse": round(statistics.mean(values), 8),
            "standard_error": round(statistics.stdev(values) / math.sqrt(episodes), 8),
        }
        for name, values in losses.items()
    }


def public_record():
    """Shared source for the browser's exact-risk grid and named checks."""
    polarities = [i / 10 for i in range(-10, 11)]
    noises = [i / 10 for i in range(21)]
    scenarios = {
        "informative": (1.0, 0.5),
        "sham": (0.0, 0.5),
        "reversed": (-1.0, 0.5),
    }
    return {
        "model": "RIV-04 unit-variance Gaussian offsets",
        "estimators": ["passive", "calibrated", "nominal"],
        "noise": noises,
        "polarity": polarities,
        "risk": [
            [[round(value, 8) for value in exact_risks(polarity, noise).values()] for polarity in polarities]
            for noise in noises
        ],
        "validation": {
            "seed": 4204,
            "episodes_per_scenario": 30_000,
            "scenarios": {
                name: {"polarity": polarity, "noise": noise, "simulation": simulate(polarity, noise)}
                for name, (polarity, noise) in scenarios.items()
            },
        },
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true", help="regenerate the website data")
    mode.add_argument("--check", action="store_true", help="verify the committed website data")
    args = parser.parse_args()
    record = json.dumps(public_record(), separators=(",", ":")) + "\n"
    if args.write:
        RESULT_PATH.write_text(record, encoding="utf-8")
    elif args.check:
        if RESULT_PATH.read_text(encoding="utf-8") != record:
            parser.exit(1, "Research IV identification data is stale. Run with --write.\n")
    else:
        print(record, end="")


if __name__ == "__main__":
    main()
