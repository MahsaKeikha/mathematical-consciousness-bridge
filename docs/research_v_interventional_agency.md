# Research V extension · Interventional agency

**Status.** The analytical result concerns the declared scalar model. The reproducibility runner generates synthetic data. BCI integration, topological benefits, and hardware validation remain research hypotheses.

## Research question

Can a neural-intention-driven robotic system distinguish intended motion from changes to its own actuators and surroundings? Neuralink's [registered PRIME study](https://clinicaltrials.gov/study/NCT06429735) evaluates an investigational implanted brain-computer interface for controlling external devices. This proposal asks a complementary downstream question about what an embodied system can infer when the decoded intention and the observed movement disagree. The benchmark does not compare devices, patients, or clinical performance.

## An identifiability benchmark

Take a short interval in which the scalar intention \(i\), actuator contribution \(b\), and world contribution \(w\) are constant. Each reading is

\[
y_j=i+u_j b+v_j w+\delta+\varepsilon_j.
\]

The declared probes \(u_j,v_j\) have values ±1. Noise is independent, centered and has variance \(\sigma^2\). The optional common offset \(\delta\) models an uncalibrated sensor. All values use dimensionless model units.

- **Passive design.** Four readings with \((u,v)=(+1,+1)\) have rank 1. Even without noise, \((i,b,w)=(0.6,0.3,0.2)\) and \((1.1,0,0)\) produce the same signal. Their intention values differ by 0.5 units. As a deliberately naive passive baseline, report the mean as the intention estimate.
- **Factorial design.** One measurement for each of \((+,+),(+,-),(-,+),(-,-)\) gives \(X=[1,u,v]\) with \(X^\top X=4I_3\). If the sensor is calibrated, the mean estimates intention, while \(\sum_j u_jy_j/4\) and \(\sum_j v_jy_j/4\) estimate the two nuisance terms. Each estimate has variance \(\sigma^2/4\). The comparison spends four readings per method. Actively changing the input supplies additional information.
- **Failure case.** If \(\delta\) is unknown, its column is identical to the intention column. The factorial design still separates the two signed contributions but recovers \(i+\delta\). More draws with the same design cannot resolve this ambiguity. An independent calibration or a justified constraint is required.

For a fixed scenario, intention RMSE for the passive mean is \(\sqrt{(b+w+\delta)^2+\sigma^2/4}\). For the factorial mean it is \(\sqrt{\delta^2+\sigma^2/4}\). If body and world contributions cancel, the passive mean can match the factorial mean for intention while the passive design still cannot identify either nuisance coefficient. A common offset can also cancel the passive bias, so the factorial mean does not uniformly dominate under sensor drift.

## Reproduce

Run from the repository root with Python 3.10 or later and no third-party packages.

```bash
python scripts/run_interventional_agency.py --trials 50000 --seed 4291
```

The script checks column orthogonality, the observational counterexample and exact noiseless recovery. It reports Monte Carlo RMSE alongside the analytic expectations for aligned nuisances, cancellation, an uncalibrated sensor and accidental passive bias cancellation. Each trial uses independently drawn Gaussian readings from each design. The browser instrument displays noiseless probe responses and analytic expected RMSE as separate quantities.

## Reference run

50,000 synthetic trials per design and scenario with seed 4291 and per-reading noise SD 0.12.

| Synthetic scenario | Passive expected / simulated RMSE | Balanced expected / simulated RMSE |
| --- | ---: | ---: |
| Aligned nuisance | 0.5036 / 0.5036 | 0.0600 / 0.0601 |
| Canceling nuisance | 0.0600 / 0.0601 | 0.0600 / 0.0598 |
| Uncalibrated sensor | 0.7524 / 0.7521 | 0.2571 / 0.2571 |
| Passive bias cancellation | 0.0600 / 0.0600 | 0.5036 / 0.5034 |

## Proposed topology experiment

Use a simulated arm with held-out actuator gain, payload, contact and sensor-offset conditions. Prespecify probe budget, operating envelope and independently defined target labels. Train a spectral or temporal decoder, a graph-feature decoder and a topology-augmented decoder using the same probe and measurement budgets. Estimate persistent homology over time-delay embeddings of synchronized command and proprioceptive residuals. Compare against topology shuffled across trials, matched feature dimension and raw-residual baselines. Fit embeddings and any decision thresholds using training runs only.

Evaluate held-out intent error, body and world attribution error, uncertainty calibration, abstention coverage, intervention cost and constraint violations. Require at least a 10% relative reduction in the prespecified intention RMSE over the strongest matched baseline to advance the hypothesis. Require a run-level 95% interval to exclude zero improvement and rule out a rise in constraint violations under the prespecified evaluation. Treat unmodeled cross-coupling, nonstationarity during the probe cycle, sensor offset and probe interactions as falsification challenges. Publish configuration, held-out assignments and residuals before any hardware or human-subject claim.
