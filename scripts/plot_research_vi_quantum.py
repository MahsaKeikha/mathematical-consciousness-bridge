"""Generate the analytic reference figure for Research VI's quantum chapter."""

from math import ceil, comb, sqrt
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


def binomial_tails(trials: int, accuracy: float) -> list[float]:
    """Return upper-tail mass at every possible number of correct responses."""
    tails = [0.0] * (trials + 2)
    for correct in range(trials, -1, -1):
        mass = comb(trials, correct) * accuracy**correct * (1 - accuracy)**(trials - correct)
        tails[correct] = tails[correct + 1] + mass
    return tails


def rejection_power(trials: int, comparisons: int) -> float:
    null = binomial_tails(trials, 0.50)
    critical = next(k for k in range(ceil(trials / 2), trials + 2) if null[k] <= 0.05 / comparisons)
    return binomial_tails(trials, 0.65)[critical]


def main() -> None:
    plt.rcParams.update({
        "font.family": "DejaVu Sans",
        "font.size": 9,
        "axes.spines.top": False,
        "axes.spines.right": False,
        "axes.titlelocation": "left",
    })
    figure = plt.figure(figsize=(11, 6.5), layout="constrained")
    grid = figure.add_gridspec(2, 4, height_ratios=[1, 1.18])
    figure.suptitle("Quantum correlations and conscious access | Analytic benchmarks", fontsize=15)

    y, x = np.mgrid[:24, :24] - 11.5
    radius = np.hypot(x, y + 2.5)
    mask = ((radius >= 4.2) & (radius <= 7.2)) | ((abs(x) < 1.6) & (y >= 4) & (y <= 9))
    click_probability = 0.05 + 0.95 * 0.70 * mask
    matched_density = click_probability / click_probability.mean()
    uniform = np.ones_like(matched_density)
    images = [
        (mask, "A1  Binary mask", "gray", 1),
        (uniform, "A2  Singles", "viridis", matched_density.max()),
        (matched_density, "A3  Matched clicks", "viridis", matched_density.max()),
        (uniform, "A4  Shifted clicks", "viridis", matched_density.max()),
    ]
    density_axes = []
    for column, (pixels, title, color_map, maximum) in enumerate(images):
        axis = figure.add_subplot(grid[0, column])
        image = axis.imshow(pixels, cmap=color_map, vmin=0, vmax=maximum, interpolation="nearest")
        axis.set_title(title)
        axis.axis("off")
        if column:
            density_axes.append(axis)
    figure.colorbar(image, ax=density_axes, label="Expected density relative to uniform", shrink=.8)

    bell = figure.add_subplot(grid[1, :2])
    visibility = np.linspace(0, 1, 101)
    bell.plot(visibility, (1 + visibility / sqrt(2)) / 4, color="#245fa7", label="Joint ++ at A₀, B₁")
    bell.plot(visibility, (1 - visibility / sqrt(2)) / 4, color="#7a459c", label="Joint ++ at A₁, B₁")
    bell.axhline(.5, color="#19715e", linestyle="--", label="Bob + at either setting")
    bell.set(title="B  Joint probabilities and local marginal", xlabel="Bell-state visibility",
             ylabel="Probability", xlim=(0, 1), ylim=(0, .57))
    bell.legend(loc="lower left", frameon=False)

    audit = figure.add_subplot(grid[1, 2:])
    sample_counts = range(20, 401)
    for comparisons, color, label in [(1, "#245fa7", "1 prespecified test"), (20, "#7a459c", "20 prespecified tests")]:
        power = [rejection_power(trials, comparisons) for trials in sample_counts]
        audit.plot(sample_counts, power, color=color, label=label)
    audit.axhline(.8, color="#626d78", linestyle=":", linewidth=1)
    audit.set(title="C  Exact binomial power", xlabel="Independent trials", ylabel="Power",
              xlim=(20, 400), ylim=(0, 1.03))
    audit.legend(loc="lower right", frameon=False)

    output = Path(__file__).resolve().parents[1] / "docs/assets/research-vi/quantum-benchmarks.png"
    figure.savefig(output, dpi=170)
    plt.close(figure)


if __name__ == "__main__":
    main()
