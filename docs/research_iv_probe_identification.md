# RIV-04: Distinguishing changes in a robot from changes in its environment

**Status:** an exact result and a reproducible synthetic benchmark for a declared model. The experiment estimates a latent body offset under interventions with specified measurement properties.

## Question

Two robots report the same increase in resistance. One may have a changed actuator and the other may be pushing against a changed environment. Passive agreement can make those explanations observationally equivalent. When can a selective probe resolve the ambiguity, and when is it safer to ignore the probe?

This extends [RIV-02](research_iv_formal_foundations.md#riv-02-body-model-prediction-under-randomized-gains), which supplies a direct calibration reading. Here the extra measurement can be informative, uninformative, or misleading under calibration shift. The target is an independently defined **functional** variable, the body offset. A successful estimate provides evidence about functional self-modeling in this benchmark. Inferring subjective experience would require a separate bridge claim and independent evidence for it.

## Observations and estimators

Let the body offset B and environment offset W be independent standard normals. Read the passive signal S = B + W. The ideal selective probe changes the sign of the environment contribution while retaining the body contribution. The observed contrast is D = k(B - W) + e, where e is independent, centered Gaussian noise with standard deviation s. The probe polarity k and s are known to the calibrated estimator. The nominal estimator continues to assume k = 1 while using the same s. The control k = 0 has the same observation count and noise level as the informative probe, but carries no contrast. This is a synthetic channel assumption. A real selective intervention would need its own calibration, carryover checks, and validation of what it changes.

The passive reading is invariant under swapping B and W. The contrast C = B - W is independent of S and has variance 2. Since B = (S + C)/2, the passive conditional mean S/2 incurs squared-error risk 1/2. The pair (C,D) has covariance 2k and D has variance 2k² + s². Gaussian conditioning gives the calibrated contrast weight a = 2k/(2k² + s²), or zero when the contrast is identically zero. Both probe estimators have the form (S + aD)/2. Expanding the residual gives:

```text
R(a,k,s) = (1 - ak)^2 / 2 + (as)^2 / 4
R_calibrated(k,s) = s^2 / [2(2k^2 + s^2)] when 2k^2 + s^2 > 0
R_nominal(k,s) = R(2/(2 + s^2), k, s)
```

The calibrated estimator can discard a sham probe. A fixed nominal estimator injects probe noise even in the sham condition and can invert the attribution under polarity reversal.

## Uncertain calibration

When only a polarity interval [l,u] is known, the least-favorable risk of a fixed affine coefficient occurs at an endpoint because risk is convex in k. If the interval contains zero, the worst-case risk is at least 1/2 and a = 0 attains it. This gives an exact reason to fall back to the passive estimate when polarity could vanish or change sign.

If the sign is known, let m and M be the smaller and larger absolute endpoint polarities. Use the known sign for a. For a nonnegative weight magnitude t, the low endpoint m has greater risk until t = 2/(m + M). Beyond that point the high endpoint dominates, and its individual risk minimizer is at most 1/M, which is at most the crossing point. The minimax weight magnitude is therefore the smaller of 2m/(2m² + s²) and 2/(m + M). This guarantee is for expected squared error within the declared interval and affine family.

## Reproducible checks

Each scenario uses 30,000 independently generated episodes with seed 4204. The estimators within a scenario share the same latent variables and noise, and scenarios reuse the seed as a common-random-number check. Entries are exact risk / simulated mean squared error. Risks are in normalized squared offset units.

| Probe at s = 0.5 | Passive | Calibrated | Nominal |
| --- | ---: | ---: | ---: |
| Informative, k = +1 | 0.5000 / 0.4985 | 0.0556 / 0.0550 | 0.0556 / 0.0550 |
| Sham, k = 0 | 0.5000 / 0.4985 | 0.5000 / 0.4985 | 0.5494 / 0.5461 |
| Reversed, k = -1 | 0.5000 / 0.4985 | 0.0556 / 0.0554 | 1.8333 / 1.8249 |

```sh
python research_iv/identification.py --check
python -m unittest discover -s research_iv -v
```

The public [data record](../website/research-iv-identification.json) includes Monte Carlo standard errors and a 21 × 21 exact-risk grid. The [interactive experiment](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-iv.html#body-world-identification) reads that grid. Generate it with `python research_iv/identification.py --write`.

## A testable follow-on protocol

In a rigid-body simulator with separate actuator and external-load inputs, randomize body-only, world-only, mixed, and sham perturbations. Match passive telemetry across contrasting cases, blind the held-out offsets to the estimator, and freeze the calibration interval before evaluation. Include direction reversals, cross-axis coupling, and delays. Report body-offset error at matched probe budgets, interval coverage, and how often the robust estimator abstains from the probe. Keep control performance and safety violations as separate outcomes. This is a proposed simulator study, separate from the completed Gaussian benchmark.

## Related work

- Bongard, Zykov, and Lipson, “Resilient Machines Through Continuous Self-Modeling,” *Science* (2006). [DOI](https://doi.org/10.1126/science.1133687)
- Pearl, “Causal inference in statistics: An overview,” *Statistics Surveys* (2009). [DOI](https://doi.org/10.1214/09-SS057)
