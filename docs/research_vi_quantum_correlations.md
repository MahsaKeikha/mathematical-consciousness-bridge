# Research VI | Quantum Correlations and Conscious Access

[Interactive chapter](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-quantum.html) · [Research VI protocol](research_vi_beyond_spacetime.md) · [Teleportation and conscious access](research_vi_teleportation.md)

## Abstract

Coincidence imaging estimates properties of a joint record. Communication requires a controlled sender input to change the distribution of the receiver's local record. This note separates those claims through a classical coincidence-imaging model and an exact two-qubit no-signalling calculation. It then specifies how to test a sender-receiver association with a prespecified score, calibrated null, and held-out replication. The calculations apply to the stated models. The proposed behavioral and resource-manipulation experiments have no reported data.

## Interactive demonstrations

- [Coincidence imaging](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-quantum.html#coincidence). Compare matched and shifted event records with the same singles and accepted-event count.
- [Bell correlations and no-signalling](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-quantum.html#bell). Reverse the joint correlation while observing Bob's unchanged local probabilities.
- [Sender-receiver study design](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-quantum.html#conscious-access). Compare rejection thresholds and power for different prespecified test families.

## Experimental basis

Preimesberger, Bogdanov, Bicket, Rembold and Haslinger generated electron-photon pairs by transition radiation in a transmission electron microscope equipped for cathodoluminescence. The authors estimated transverse position and momentum correlations using coincidence-based imaging and assessed a continuous-variable entanglement witness derived from an uncertainty relation. They reported violation of the witness bound at more than 24 standard deviations under their analysis. The result is evidence for electron-photon entanglement under the witness assumptions. The cited experiment concerns the joint physical state and contains no sender-receiver behavioral protocol. Its witness and the two-qubit CHSH calculation below are distinct observables. [Primary paper, Nature Physics (2026)](https://doi.org/10.1038/s41567-026-03506-x)

### Classical reference for coincidence imaging

Let $X$ be a uniformly distributed pixel in a finite grid, shared by a correlated pair of classical events. The position-resolving detector records $X$ for each pair. The partner passes through a binary mask $M(X)$ and produces a bucket-detector click $C$ with probability

$$
q(x)=P(C=1\mid X=x)=a+(1-a)\eta M(x).
$$

Here $a$ is the probability of an independent accidental click, and $\eta$ is the probability of a true click at a transmitting pixel. The simulator reports the position histogram, mask, and click-conditioned histogram. The position marginal is uniform in expectation. For click probability greater than zero, Bayes' rule gives

$$
P(X=x\mid C=1)=\frac{q(x)}{\sum_j q(j)}.
$$

The expected bright-dark Michelson contrast is $(q_1-q_0)/(q_1+q_0)$, with $q_0=a$ and $q_1=a+(1-a)\eta$. The same contrast holds for the corresponding conditional probabilities because they share the normalization factor. At $a=\eta=0$ the conditional law and contrast are undefined. Increasing the sample size reduces sampling variability. Accidental events add a uniform component under this reference model. This is a pedagogical model with perfect pairing and independent accidentals. Actual coincidence windows, detector efficiencies, backgrounds and registration require experimental calibration. Image reconstruction alone is compatible with classical correlations. [Pittman et al. (1995)](https://doi.org/10.1103/PhysRevA.52.R3429) · [Bennink, Bentley and Boyd (2002)](https://doi.org/10.1103/PhysRevLett.89.113601)

### Event alignment as a negative control

The lab can pair every accepted click $C_i$ with either its recorded position $X_i$ or the next event's position $X_{i+1}$, using one circular shift to preserve the number of observations. The simulated pairs are sampled independently across events. Under this model, $C_i$ and $X_{i+1}$ are independent, so the shifted click-conditioned position law equals the uniform marginal in expectation. The experiment holds the position record and the number of accepted clicks fixed. Residual structure in the shifted histogram reflects sampling variation. Real instruments can have drift, periodic backgrounds, or serial dependence. For such data, validate the lag or event mixing against independently measured accidental rates before treating a shifted record as a negative control.

## Joint correlations and local records

Let $\rho_{AB}$ be the shared state and let Alice, after choosing setting $x$, apply a local quantum instrument with Kraus operators $K_{a,j\mid x}$ satisfying $\sum_{a,j}K_{a,j\mid x}^{\dagger}K_{a,j\mid x}=I_A$. Bob's unconditional reduced state is

$$
\rho'_B(x)=\operatorname{Tr}_A\!\left[\sum_{a,j}
(K_{a,j\mid x}\otimes I_B)\rho_{AB}
(K_{a,j\mid x}^{\dagger}\otimes I_B)\right]=\rho_B.
$$

The last identity follows from cyclicity over operators on the traced subsystem and completeness. Bob's local measurement probabilities therefore remain independent of $x$ while Alice's outcome is unobserved and no other signal reaches him. A subensemble conditioned on Alice's outcome may have a different reduced state. Identifying that subensemble requires access to her outcome or an equivalent comparison record. The identity holds for arbitrary local trace-preserving operations, including settings chosen by an agent. [Eberhard (1978)](https://doi.org/10.1007/BF02728628)

The Bell simulator uses $\rho(v)=v|\Phi^+\rangle\langle\Phi^+|+(1-v)I/4$ for visibility $0\le v\le 1$. The observables are $A_0=Z$, $A_1=X$, $B_0=(Z+X)/\sqrt 2$ and $B_1=(Z-X)/\sqrt 2$. Outcomes are $a,b\in\{+1,-1\}$. The correlators are $E_{00}=E_{01}=E_{10}=v/\sqrt 2$ and $E_{11}=-v/\sqrt 2$. Thus

$$
P(a,b\mid x,y)=\frac{1+abE_{xy}}4,
\qquad P(b\mid x,y)=\frac12,
\qquad |S|=2\sqrt 2 v.
$$

The displayed settings exceed the CHSH local bound of 2 when $v>1/\sqrt 2$. Falling below that threshold does not determine whether the source state is separable. This calculation assumes ideal measurements and uses theory probabilities. A laboratory Bell claim also requires a statistical analysis and control of relevant loopholes. Bell nonlocality, steering, and entanglement are distinct operational criteria. [Clauser et al. (1969)](https://doi.org/10.1103/PhysRevLett.23.880) · [Hensen et al. (2015)](https://doi.org/10.1038/nature15759) · [Wiseman et al. (2007)](https://doi.org/10.1103/PhysRevLett.98.140402)

## Proposed sender-receiver study

### Primary estimand and comparators

Define accuracy as the probability that a frozen decoding rule, operating on the receiver's prespecified record, recovers a sender target sampled independently and uniformly per trial. Time-stamp and commit the receiver score before the target is revealed. Specify what the sender sees, what the receiver reports, and the response window in advance. An isolated receiver guessing random bits has a null accuracy of $1/2$ if the trial design excludes access to the target. A higher null cap used in a sensitivity analysis represents an independently justified conventional bound.

Randomize sender access versus a matched sham condition with identical apparent trial timing. Hold out sessions or participants from decoder development and freeze the decoder and exclusions before unblinding. Separate acquisition logs and audit synchronization artifacts, acoustic and electromagnetic channels, metadata exchange, experimenter cues, and early target exposure. Stratify or randomize by site and session. Report trial losses and treatment of incomplete trials. The primary analysis requires a justified randomization or sampling model.

| Claim | Required comparison | Interpretation if the comparison succeeds |
| --- | --- | --- |
| Receiver association | Frozen receiver predictions versus independent target bits and matched sham | Estimates an association under the specified controls. |
| Dependence on an entangled resource | Randomized verified entangled preparation versus a separable control, crossed with sender access | Tests whether a prespecified interaction term differs by resource. Preparation verification and control equivalence require separate calibration. |
| Dependence on conscious access | Independently validated conscious-access manipulation with matched stimulus parameters, sensory cues and response demands | Tests the specified behavioral contrast. Report objective discrimination and confidence separately. |

The no-signalling calculation predicts no receiver-only advantage from manipulating an isolated shared resource under its assumptions. Apparent effects require checks against conventional explanations and independent replication before any mechanism is attributed. Resource and conscious-access manipulations are proposals contingent on a physical apparatus and valid comparators. Existing microscopy data do not supply those elements.

### Exact reference calculation

For $n$ independent scored trials with common accuracy $q$, $K\sim\mathrm{Binomial}(n,q)$. Under the composite null $q\le q_0$, the upper tail is maximized at $q_0$. With a predeclared family of $m$ tests, the lab uses the smallest threshold $k$ satisfying

$$
P_{q_0}(K\ge k)\le 0.05/m.
$$

Power is $P_{q_1}(K\ge k)$ under the assumed fixed alternative $q_1$. The Bonferroni family-wise guarantee holds without independence across tests. Each individual test still requires a valid null distribution. If trials share session-level state, use a prespecified blocked randomization or a valid clustered analysis. A fixed binomial sample-size calculation cannot justify unrestricted interim looks or data-dependent endpoints. The selected null cap, test family, and alternative accuracy must be reported with the power estimate.

## Benchmark figure

![Analytic benchmarks with four coincidence model images, Bell joint and marginal probabilities, and two binomial power curves](assets/research-vi/quantum-benchmarks.png)

**Figure 1. Analytic model predictions.** A compares the binary object mask with the expected position densities, using $a=0.05$ and $\eta=0.70$. A2 through A4 share a color scale normalized to uniform density. B fixes Bob's setting at $B_1$ and compares joint and marginal probabilities as the Bell-state visibility varies. C uses null accuracy $q_0=0.50$, alternative accuracy $q_1=0.65$, and a family-wise error budget of 0.05. The sawtooth changes in power arise because the rejection threshold is an integer. All panels are calculated from the specified models.

Regenerate the figure with Python, NumPy, and Matplotlib. [Figure source](../scripts/plot_research_vi_quantum.py)

```sh
python scripts/plot_research_vi_quantum.py
```

## Reproducibility

The browser evaluates the Bell table and binomial tails directly. The coincidence illustration uses a deterministic pseudorandom sequence with seed 82137 and a 24-by-24 binary mask. At $v=1$, $|S|=2\sqrt 2$ and every Bob marginal is $1/2$. At $n=100$ and $q_0=0.5$ with one test, the rejection threshold is 59 correct responses. At $\eta=0$ and $a>0$, the mask contrast is zero in expectation. The source defines the supported parameter ranges and rendering. The figures are AI-generated concept illustrations. [Browser implementation](../website/research-vi-quantum.js)
