"""Synthetic body-model benchmark. No claim of subjective experience."""
import json
import random
import statistics


def run(seed=42, episodes=1000):
    if episodes < 2:
        raise ValueError("At least two independent episodes required")
    rng = random.Random(seed)
    rows = []
    for _ in range(episodes):
        gain = rng.uniform(0.4, 1.6)
        # Independent calibration probe and held-out action.
        probe = gain + rng.gauss(0, 0.05)
        action = rng.choice((-1.0, 1.0))
        target = gain * action + rng.gauss(0, 0.05)
        reactive = action
        embodied = probe * action
        rows.append(((reactive-target)**2, (embodied-target)**2))
    differences = [a-b for a,b in rows]
    return {
        "seed": seed, "episodes": episodes,
        "reactive_mse": statistics.mean(a for a,b in rows),
        "body_model_mse": statistics.mean(b for a,b in rows),
        "paired_improvement": statistics.mean(differences),
        "paired_standard_error": statistics.stdev(differences)/episodes**0.5,
        "claim": "Synthetic prediction benchmark only",
    }

if __name__ == "__main__":
    print(json.dumps(run(), indent=2))
