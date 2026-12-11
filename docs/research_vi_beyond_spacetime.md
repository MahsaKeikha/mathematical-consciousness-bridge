# Research VI | Beyond Spacetime

**Mathematical Consciousness Bridge · Proposed research program**

Mahsa Keikha, PhD · [Interactive chapter](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi.html)

## Research question

If accessible spacetime is embedded in a richer mathematical structure, which distinctions in that structure could an observer resolve through physically available measurements and interventions? The program connects that question to a tractable study of how agents represent and influence reachable futures.

## Models and implementation

| Investigation | Model | Scope |
| --- | --- | --- |
| Dimension explorer | Rotate vertices and edges of the Euclidean n-cube in the plane of the first and last coordinates and project onto the first two coordinates | Projection geometry for 1D to 10D. Relativistic causality requires a separate spacetime metric. |
| Geometry laboratory | Product model M₄ × K₆ with the scalar mass spectrum of one flat compact circle as a worked example | Geometry can enter effective observables. Detector ceiling is idealized. |
| Multiverse architectures | Exponentially attenuated transfer, interference visibility, and tilted quartic potential | Illustrations for geometric, Everettian, and landscape frameworks respectively. Each model has its own state and observables. |
| Decoherence | Equal-amplitude joint state with real environmental overlap γ. P(+) = (1 + γ cos φ)/2 after the phase-sensitive basis change | Tracing out the environmental states multiplies the system coherence by γ. |
| Agency | Rolling estimator versus latest reading, scored against a known synthetic state | Functional inference benchmark. Longer windows trade variance against lag. |
| Trajectory optimization | Scalar integrator, quadratic terminal loss, quadratic effort, additive independent noise | Comparison of feedback and a fixed action sequence with identical disturbances. |
| Falsifiability | One-sided Gaussian z-test with known variance and a declared 5% false-positive rate | Power conditional on the model. Equal readout distributions cannot identify a mechanism. |
| Accessibility | Controlled Gaussian discrimination with a shared observation variance | An analytic example of how a probe can break passive observational equivalence. |

## Interventional accessibility benchmark

Take two models for a single readout under a controlled probe p.

- H₀ gives N(0, σ²).
- H₁ gives N(gp, σ²).

Here σ > 0 is a calibrated noise level and g is a hypothesized differential response. With p = 0 both distributions coincide, so repeated passive observations have identical likelihoods. Under p ≠ 0 and g ≠ 0, the expected log-likelihood ratio under H₁ is g²p²/(2σ²) nats per independent readout. For independent readings with known probe settings pᵢ, total divergence is g² Σpᵢ²/(2σ²).

With a budget Σpᵢ² ≤ B, the total divergence is at most g²B/(2σ²), attained by any feasible schedule that exhausts B under this model. Optimizing placement of that effort requires additional structure, such as saturation, drift, adaptation, variable sensor variance, nuisance parameters, or constraints on individual probes. If an ordinary hidden-variable model also predicts N(gp, σ²) for every allowed p, it remains interventionally equivalent. Any proposed new mechanism must supply a further testable contrast.

## Experimental sequence

1. **Observer hypothesis.** In a partially observable task, fit an observation-history model and a current-observation baseline on identical training data. Compare out-of-sample predictions on held-out participants or sessions. Predeclare the metric, noise conditions and uncertainty interval.
2. **Navigator hypothesis.** Compare planning, reactive and cached policies under matched observations and action limits. Evaluate goal attainment, action cost and adaptation after held-out changes in dynamics.
3. **Coupling hypothesis.** Formulate the physical interaction and predicted response before collecting data. Include conventional confounds, independent instrument calibration, sham interventions and a reproducibility target. Joint predictions for more than one observable would give stronger means of distinguishing rival explanations.
4. **Accessibility extension.** Construct families of models with identical passive measurements. Characterize which interventions break equivalence under energy, time and sensor constraints. Benchmark discrimination on synthetic data before proposing physical experiments.

For the scalar control model, with m steps remaining and state x, the nominal optimal first action is (goal − x)/(λ + m) for λ > 0. This follows by minimizing squared terminal error plus effort: equal actions minimize total squared effort at a fixed cumulative action. Independent additive zero-mean disturbances add a state-independent term to the quadratic expected value, preserving the feedback action. The fixed sequence uses the initial state for every step. The page uses deterministic Gaussian draws and paired trial seeds to make comparisons reproducible.

## Foundations

- Candelas, Horowitz, Strominger & Witten. [Vacuum configurations for superstrings](https://doi.org/10.1016/0550-3213(85)90602-9).
- Witten. [String theory dynamics in various dimensions](https://arxiv.org/abs/hep-th/9503124).
- Douglas. [The string theory landscape](https://arxiv.org/abs/1812.08260).
- Everett. [Relative state formulation of quantum mechanics](https://doi.org/10.1103/RevModPhys.29.454).
- Schlosshauer. [Decoherence, the measurement problem, and interpretations of quantum mechanics](https://doi.org/10.1103/RevModPhys.76.1267).
- Kaelbling, Littman & Cassandra. [Planning and acting in partially observable stochastic domains](https://doi.org/10.1016/S0004-3702(98)00023-X).
- Kullback & Leibler. [On information and sufficiency](https://doi.org/10.1214/aoms/1177729694).

The illustrations are AI-generated concept artwork. Quantitative results on the chapter page are mathematical or synthetic model outputs.
