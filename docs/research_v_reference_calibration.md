# Independent reference calibration for embodied agency

Research IV and V · Analytical result and synthetic experiment

The [interventional agency model](research_v_interventional_agency.md) separates actuator and environment contributions using a balanced probe cycle. A common sensor offset still aliases intention. This extension asks how to divide a finite measurement budget between probe cycles and an independent reference measurement.

## Model and result

Use a budget of B scalar readings. Run k complete four-reading probe cycles and use r = B − 4k reference readings, with k ≥ 1 and r ≥ 1. The reference has a known target value. After subtracting that target, its readings have mean δ + Δ, where δ is the common sensor offset and Δ is reference mismatch. For example, a reference taken on a different optical path can have a systematic offset relative to the motion measurements.

Within each probe cycle, average the four signs from the published model. The resulting mean has expectation i + δ, with actuator and environment contributions canceled. Subtract the reference average to estimate intention i. With independent centered noise per reading and standard deviations σₘ and σᵣ, the resulting mean squared error is

```text
MSE(k) = σₘ² / (4k) + σᵣ² / (B − 4k) + Δ²
```

The first two terms follow from variance addition under independence. The last is the square of the bias −Δ. Search the feasible integer values of k to find the minimum, choosing the smaller k in an exact tie. With a continuous allocation and both noise levels positive, the motion-to-reference reading ratio is σₘ / σᵣ. This follows by setting the derivative of the variance with respect to the number of motion readings to zero. The four-reading constraint can shift the best feasible split.

When B = 28, σₘ = 0.12, and σᵣ = 0.24, the optimum uses 8 motion readings and 20 reference readings. Expected RMSE is approximately 0.0684 model units with a matched reference. A mismatch of 0.10 raises it to approximately 0.1212 and leaves the optimal split unchanged under the fixed-mismatch model. In 20,000 simulated trials per split and condition, the observed RMSEs at the optimal allocation were 0.0683 and 0.1214, respectively. More samples reduce the random error but cannot eliminate fixed mismatch.

## Reproduction and transfer test

```sh
python scripts/run_reference_calibration.py
```

The runner compares the derived expectation against a seeded synthetic experiment for every feasible split, with matched and mismatched references. It uses the original balanced probe responses and independently sampled reference readings.

For a Physical AI follow-up, preregister a reference artifact and an independent measurement readout, then hold out sensor drift, mounting changes and payload conditions by run. Compare probe-only estimation, matched calibration and deliberately mismatched calibration at the same reading budget. Report intention RMSE and reference-transfer bias by held-out condition. The scalar model predicts that the measured variance should decrease with budget while a stable mismatch leaves a bias floor. Correlated, drifting or intervention-dependent offsets are failure modes outside the stated model. The analysis is synthetic and makes no hardware or clinical performance claim.
