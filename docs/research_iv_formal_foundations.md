# Research IV: Formal foundations

Proposed RIV propositions are numbered independently of the existing P100 frontier until integration review.

## RIV-01: Robust one-step action feasibility

Consider x_next = x + dt*u + w with dt > 0, |u| <= U, |w| <= W and safe interval [L,H]. Assume exact state measurement and a known disturbance bound.

The set of robustly feasible actions is the interval

[max(-U,(L+W-x)/dt), min(U,(H-W-x)/dt)].

Proof: the minimum and maximum possible successor states occur at w=-W and w=W. Requiring both extremes to belong to [L,H] gives the two linear inequalities. Intersecting with actuator bounds gives the result. An empty interval means no admissible robust one-step action exists. Projection of a proposed action onto the nonempty interval minimizes squared deviation. Repeated feasible application preserves the interval by induction, but feasibility at every future step is a separate assumption.

Implementation: research_iv/assurance.py. Floating point arithmetic is not a formal numerical certificate.

## RIV-02: Body-model prediction under randomized gains

Let G have mean 1 and variance s^2, A be an independent random sign, and Y=GA+epsilon with independent zero-mean noise of variance v. A calibration probe P=G+eta has independent zero-mean noise of variance c.

The reactive predictor A has expected squared error s^2+v. The calibrated predictor PA has expected squared error c+v. Therefore the expected improvement is s^2-c.

Proof: expand the squared residuals and use independence, zero means and A^2=1. The result is specific to this data-generating model and does not establish general superiority or subjective experience. Both predictors must receive equivalent access to observations in future architecture comparisons.

## RIV-03: Metacognitive scoring

For a binary failure event Y with conditional probability p given information I, the conditional expected Brier loss of forecast q equals (q-p)^2+p(1-p). Hence truthful conditional probability uniquely minimizes expected loss. This is a standard proper-scoring identity, not a novel theorem.

Calibration must be evaluated on independent held-out episodes, with uncertainty and distribution shift explicitly reported. A low Brier score does not establish consciousness.

## RIV-04: Body versus environment identification

[The selective-probe result](research_iv_probe_identification.md) derives the exact Gaussian risk for a calibrated probe, a sham, and a polarity reversal. It also gives the minimax affine weighting rule when the probe polarity is only known to lie in an interval.

## Scientific status

RIV-01 and RIV-02 are elementary derivations for the reference model. RIV-03 is established scoring-rule theory. These provide testable engineering foundations, not claims of unprecedented scientific discovery. Hardware deployment requires separate verification.
