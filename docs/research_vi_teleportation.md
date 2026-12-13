# Research VI | Quantum Teleportation and Conscious Access

[Interactive chapter](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-teleportation.html) · [Quantum correlations protocol](research_vi_quantum_correlations.md) · [Research VI protocol](research_vi_beyond_spacetime.md) · [Quantum Bridge engineering protocol](research_vi_quantum_bridge.md)

## Abstract

This extension studies three observable quantities in a teleportation task. State-transfer fidelity describes the physical channel. State-discrimination accuracy describes the information available to a receiver operating on the output. Report accuracy describes a subsequent behavioral response to a decoded display. The first two are derived for a single-qubit protocol with an isotropic entangled resource. The third is illustrated by an explicit response model and a proposed experiment. The calculations make no claim that subjective experience has been transferred.

## Protocol and receiver state

Alice receives a single unknown qubit in state $\rho$. Alice and Bob share $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$. Alice measures her two qubits in the Bell basis and obtains two bits $(a,b)\in\{0,1\}^2$. Each outcome has probability $1/4$. Fix the labeling convention in which Bob's conditioned state is

$$
\rho_{a,b}=X^b Z^a\,\rho\, Z^a X^b.
$$

Bob applies the inverse correction $Z^a X^b$ after receiving the bits over a classical channel. An ideal implementation then recovers $\rho$ on Bob's system. Alice's Bell measurement consumes the original input in this protocol. The quantum state transfer does not carry the material system from Alice to Bob. [Bennett et al. (1993)](https://doi.org/10.1103/PhysRevLett.70.1895) · [Bouwmeester et al. (1997)](https://doi.org/10.1038/37539)

Before the bits arrive, Bob's operational state is the average over the unavailable outcomes,

$$
\rho_B=\frac14\sum_{a,b}X^b Z^a\,\rho\,Z^a X^b=\frac I2.
$$

To see the identity, expand $\rho=(I+\boldsymbol r\cdot\boldsymbol\sigma)/2$. Each nonidentity Pauli component changes sign under two of the four conjugations and cancels in the sum. Every local measurement on Bob's state is therefore independent of Alice's input until the classical side information is available. Conditional predictions in a selected Bell subensemble use that side information. The protocol's free parameters and observed outcomes have different roles. Preparing an input can be controlled by the experimenter. The Bell outcome remains random.

## Isotropic noise and the classical benchmark

Let the shared resource be $v|\Phi^+\rangle\langle\Phi^+|+(1-v)I_4/4$, where $0\le v\le1$. The circuit and correction are ideal. In the maximally mixed resource term Bob has $I/2$ and the Bell outcomes remain uniform. Linearity gives the corrected channel

$$
\mathcal T_v(\rho)=v\rho+(1-v)I/2.
$$

For a pure input, define fidelity as $F=\operatorname{Tr}[\rho\,\mathcal T_v(\rho)]$. It equals $(1+v)/2$ for every pure input. Before correction the browser also shows the fidelity for the selected input and stage. That conditional quantity need not represent the channel average.

In the classical comparison, a receiver can only prepare a qubit from a classical record obtained by measuring one copy of the unknown input. Assume all trials are scored and the input directions are uniform on the Bloch sphere. The mean fidelity is then at most $2/3$. The same bound applies to the equally weighted six Pauli-axis eigenstates, provided the preparation label is hidden and one copy is supplied. For a proof, write the measurement effects as $M_j=w_j(I+\boldsymbol m_j\cdot\boldsymbol\sigma)$, with $w_j\ge0$, $\sum_j w_j=1$, and $\lVert\boldsymbol m_j\rVert\le1$. On outcome $j$, prepare a state with Bloch vector $\boldsymbol s_j$. Averaging the scoring rule uses $\mathbb E[\boldsymbol r]=0$ and $\mathbb E[\boldsymbol r\boldsymbol r^\top]=I_3/3$. The mean is

$$
\overline F=\frac12+\frac16\sum_j w_j\,\boldsymbol m_j\cdot\boldsymbol s_j\le\frac23.
$$

A projective measurement followed by preparation of its result attains equality. In the isotropic model above, pure-state fidelity exceeds this benchmark iff $v>1/3$. Different input priors, additional copies, known preparation labels, or selective acceptance require their own benchmark. [Massar and Popescu (1995)](https://doi.org/10.1103/PhysRevLett.74.1259) · [Horodecki, Horodecki and Horodecki (1999)](https://doi.org/10.1103/PhysRevA.60.1888)

## Time travel, proper time, and causal loops

[Interactive clock comparison and loop model](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-teleportation.html#time-travel)

### Clock comparison in flat spacetime

Let home-frame coordinate time run from $0$ to $T$ between departure and reunion. The home clock remains at rest. The traveler moves at speed $v<c$ on two equal coordinate-time legs with opposite velocities and an idealized instantaneous turnaround. In flat spacetime the proper-time differential is $d\tau=dt\sqrt{1-v(t)^2/c^2}$. The constant-speed legs give

$$
\tau_{\mathrm{home}}=T,\qquad
\tau_{\mathrm{traveler}}=T\sqrt{1-v^2/c^2},\qquad
\Delta\tau=T-\tau_{\mathrm{traveler}}.
$$

At $T=10$ years and $v=0.8c$, the clocks read 10 and 6 elapsed years at reunion. Both travelers reach the same future event. Their elapsed times differ because the worldlines differ, independently of the observers' reports. Both clocks advance along future-directed timelike paths. Implementing a finite turnaround or including gravity requires integrating proper time along the corresponding trajectories. Hafele and Keating measured relativistic clock differences using airborne atomic clocks in Earth's gravitational field. Their experiment combines motion and gravity. [Hafele and Keating (1972)](https://doi.org/10.1126/science.177.4044.168)

A behavioral extension can compare physical elapsed time with judged duration. Randomize cues and attention across matched clock intervals, record duration estimates and confidence separately, and reserve held-out trials to assess the model. A change in the report under fixed clock readings would concern judgment of duration. The relativistic calculation predicts the clock readings and contains no model of that judgment.

### A stipulated causal loop

Some formal spacetime solutions contain closed timelike curves under specified assumptions. Consider a separate abstract model that assumes an available loop and carries a classical bit. For deterministic update $f$ and incoming bit $b$, require $f(b)=b$. The identity map has two fixed points. Reset to zero has one. Inversion has none. If instead consistency is imposed on probability distributions, inversion maps probability $p$ of bit one to $1-p$ and fixes $p=1/2$. That stationary ensemble does not supply a consistent individual classical bit history.

The fixed-point exercise imposes a boundary condition on a model and supplies no physical mechanism for generating the loop. Proposed spacetime constructions face questions of energy conditions, stability, and chronology protection. The teleportation calculation in this protocol uses ordinary causal ordering and requires the classical outcome before the Pauli correction can reconstruct the input. [Morris, Thorne and Yurtsever (1988)](https://doi.org/10.1103/PhysRevLett.61.1446) · [Hawking (1992)](https://doi.org/10.1103/PhysRevD.46.603)

## A proposed measurement of observer access

### Predicted physical decoding and behavioral reporting

Encode a fair binary target in one of two pure qubit states whose Bloch vectors are separated by angle $\theta$. Retain Bob's local state or let him apply the correction, depending on the assigned condition. For equal priors, optimal single-copy discrimination of $\rho_0$ and $\rho_1$ gives probability $1/2+\lVert\rho_0-\rho_1\rVert_1/4$. The corrected channel contracts their Bloch-vector difference by $v$. Thus

$$
P_{\mathrm{decode}}=\frac12\bigl(1+v\sin(\theta/2)\bigr).
$$

Before communication, both target states at Bob are $I/2$ and optimal accuracy is $1/2$. The display model presents the optimal decoder's binary output to a participant. With probability $1-\ell$ the participant reports the display correctly, and with probability $\ell$ they respond with a fresh fair bit. Under those assumptions the predicted accuracy against the original target is $P_{\mathrm{report}}=(1-\ell)P_{\mathrm{decode}}+\ell/2$. This is a stipulated response model. It neither estimates $\ell$ from data nor treats a correct report as a sufficient measure of subjective experience. [Chefles (2000)](https://doi.org/10.1080/00107510010002599)

### Proposed comparisons and interpretation

1. **Characterize the channel.** Randomize a hidden input from the six-state ensemble and compare teleportation against a predeclared measure-and-prepare control. Estimate average fidelity from independently scored receiver measurements with uncertainty. Report all trial handling, including heralding, losses, and exclusion rules. The binary task has its own discrimination endpoint. Its labels must stay hidden from the receiver, and the six-state $2/3$ bound does not apply to binary report accuracy.
2. **Measure device and report accuracy separately.** On binary trials, lock the device's decoded output before collecting the participant's report. Preserve identical display timing, appearance, and response demands across conditions. Include a yoked display control so that the origin of the displayed bit can vary while its observable distribution is matched. Predefine a primary contrast for objective reports and a separate measure of visibility or confidence.
3. **Interpret differences at the measured stage.** Above-chance decoding after classical correction is consistent with the physical protocol. Better reports can follow from a better decoder through an ordinary display. To investigate conscious access, compare a prespecified behavioral measure at matched display evidence. Any claim about transporting conscious experience would require additional operational criteria and independent empirical evidence.

No participant data are reported here. The browser implements the stated Bloch-vector equations, optimal discrimination, and random-response model without fitting parameters. [Implementation](../website/research-vi-teleportation.js) · [State-transfer lab](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-teleportation.html#protocol-lab) · [Observer study lab](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-teleportation.html#access-lab)

## Choosing among possible futures

[Interactive probability and strategy models](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-teleportation.html#possible-futures)

The question is whether an agent can change the chance of a preferred outcome and, if so, which physical intervention mediates the change. In a monitored quantum system a jump can describe an abrupt transition inferred from a detector record. That usage does not identify a transition between Everett branches or between cosmological regions. The models below concern controllable outcome distributions and reachable states. [Nagourney, Sandberg and Dehmelt (1986)](https://doi.org/10.1103/PhysRevLett.56.2797) · [Schlosshauer (2005)](https://doi.org/10.1103/RevModPhys.76.1267)

### Physical preparation and postselection

Prepare $\rho_v=v|0\rangle\langle0|+(1-v)I/2$, with visibility $0\le v\le1$. Apply rotation $R_y(\theta)=\exp(-i\theta Y/2)$ and measure in the computational basis. The Born probability of target outcome $1$ is

$$
p_1(\theta,v)=v\sin^2(\theta/2)+\frac{1-v}{2}=\frac{1-v\cos\theta}{2}.
$$

At $v=1$ a rotation by $\pi$ prepares the target eigenstate with certainty in the ideal model. At $v<1$ the largest attainable target probability in this family is $(1+v)/2$. If the retained set is exactly the target outcomes, its expected fraction is $p_1$. Its conditional target probability is one for $p_1>0$ and undefined for $p_1=0$. Report both denominators. Changing $\theta$ alters the physical preparation. Postselection changes the population described by the statistic. The simulator uses probabilities from the model rather than observed events.

### Agency under a deadline

Consider a goal state and a failure state, both absorbing. A cautious attempt reaches the goal with probability $0.25$ and otherwise leaves the opportunity available. A faster attempt reaches the goal with probability $0.55$, permanently loses the opportunity with probability $r\in[0,0.45]$, and otherwise allows another attempt. Assume these transition probabilities hold conditional on the current state and action. For $k$ attempts remaining, the maximum goal probability satisfies

$$
V_0=0,\qquad
V_k=\max\left\{0.25+0.75V_{k-1},\;0.55+(0.45-r)V_{k-1}\right\}.
$$

The rule follows by conditioning on the first transition and continuing optimally if the opportunity remains. Fixed strategies use only their corresponding update. With one attempt left the faster action is optimal. With more time, a cautious first action is optimal when $(0.30+r)V_{k-1}\ge0.30$. The model illustrates how a goal, measured constraints, and a choice of physical actions can change outcome probabilities. Its numerical probabilities are stipulated, and an application would estimate transition probabilities and check uncertainty before selecting a policy.

### Proposed test of an intention-only hypothesis

Hold the apparatus settings fixed and use a previously calibrated binary quantum measurement. Assign a fresh, independent fair target on each trial and reveal it to the participant while isolating the apparatus from the target and participant. Lock the instrument log and evaluation window before matching the outcome to the target. Include blinded sham conditions and account for every scheduled trial according to prespecified rules. Under the null that each fresh target is independent of its corresponding instrument outcome conditional on trial history, the hit indicator has conditional probability $1/2$ even when the instrument has an unequal marginal probability for 0 and 1. For a fixed number of scored trials with complete independently assigned targets, the reference hit count is binomial. If the protocol uses blocked assignments or correlated exclusions, build the reference distribution from the actual randomization protocol.

Predeclare a minimum meaningful effect, report an interval for target agreement, and reserve a separate replication set. A result exceeding the calibrated null would establish a deviation under the tested controls. A branch-selection account would also need a quantitative prediction distinguishing it from ordinary signal leakage, apparatus drift, reporting effects, and other mechanisms. The proposed design does not generate evidence of such an effect. The deliberate choice in the agency model is a choice of action under uncertainty. It does not require altering the Born rule or travelling between universes.
