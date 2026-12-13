# Research VI | Quantum Transport System

**Build reference for a photonic teleportation demonstrator**

[Interactive workbench](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-teleportation-workbench.html) · [Quantum Bridge system model](research_vi_quantum_bridge.md) · [Teleportation derivation](research_vi_teleportation.md)

![Concept view of the sender and receiver facility](../website/assets/research-vi/teleportation-workbench/facility.webp)

*AI-generated concept illustration. This reference describes a proposed laboratory build and synthetic verification cases. No performance measurements are reported.*

## Objective and design boundary

The first demonstrator transfers one independently prepared polarization qubit to an existing photon at a remote station. The experiment scores the corrected output against blinded preparation labels and logs attempts that failed to produce an accepted output. Quantum-state fidelity, classical object replication, and continuity of experience require different observables and evidence. The prototype addresses state transfer. [Bennett et al., 1993](https://doi.org/10.1103/PhysRevLett.70.1895) · [Bouwmeester et al., 1997](https://doi.org/10.1038/37539) · [Valivarthi et al., 2016](https://doi.org/10.1038/nphoton.2016.180)

## Phase 1 photonic bench

Prepare an entangled pair with one photon at the analyzer and one at the receiver. A separate heralded source provides the input photon, whose polarization is prepared in a blind test state. The input and local resource photon interfere at the Bell analyzer. A recognized detector pattern produces a classical label and trial identifier. The remote photon is delayed or stored while the outcome label is transmitted, decoded and used to select a polarization correction. A separately calibrated analyzer measures the output. A shared pump or synchronization reference can help establish temporal overlap. It does not guarantee indistinguishability or entanglement quality.

```mermaid
flowchart LR
    S[Heralded input preparation] --> A[Photonic Bell analyzer]
    Q[Entangled-pair source] --> A
    Q --> D[Receiver optical delay or memory]
    A --> C[Classical label and timestamp]
    C --> M[Feed-forward correction]
    D --> M
    M --> R[Calibrated receiver readout]
```

| Subsystem | Bench components | Commissioning observable |
| --- | --- | --- |
| Photonic sources | Entangled photon-pair source, heralded input source, polarization preparation | Source brightness, coincidences, multipair contamination, input-state calibration and overlap at the analyzer. |
| Bell analyzer | Interference optics, polarization analysis, single-photon detectors and time tagger | Bell-label confusion matrix or an equivalent calibrated outcome model, time-window sensitivity and accepted patterns. |
| Classical feed-forward | Trial matcher, timing reference, classical data link, modulator driver | Worst-case detection-to-switch latency, jitter, response to dropped or duplicate labels and bounded acceptance window. |
| Receiver | Optical delay or memory, polarization correction and separate readout | Storage loss, polarization drift, correction error and readout calibration. |

The receiver window must exceed the end-to-end detection, decoding, message and actuator latency with an experimentally justified jitter margin. Optical fiber added for delay also adds loss. An input herald identifies preparation of the input photon. A recognized analyzer event identifies a usable Bell-label pattern. An event-ready resource herald, if required, must be demonstrated without consuming the receiver photon. Synchronization and coincidence selection are separate checks. [Hong, Ou and Mandel, 1987](https://doi.org/10.1103/PhysRevLett.59.2044) · [Calsamiglia and Lütkenhaus, 2001](https://doi.org/10.1007/s003400000484)

## Circuit verification matrix

Label the Bell outcomes by $(a,b)$ with the convention $00=\Phi^+$, $01=\Psi^+$, $10=\Phi^-$ and $11=\Psi^-$. The indexed Pauli is $P_{a,b}=X^b Z^a$. For a conditioned output, the state before correction is $P_{a,b}\rho P_{a,b}^{\dagger}$ in the ideal model. The decoder applies the inverse Pauli associated with its interpreted bits. A bit swap can therefore leave a nonidentity residual Pauli, up to overall phase. For a pure Pauli eigenstate and initial visibility $v$, the simulated score is $(1+s v)/2$, where $s=+1$ if the residual preserves the target eigenstate and $s=-1$ if it reverses the Pauli eigenvalue.

The workbench evaluates the six eigenstates of $X$, $Y$ and $Z$ against all four outcomes. It displays the full circuit separately from a passive analyzer limited to the two $\Psi$ outcomes. Under the declared ideal model each Bell outcome occurs with probability $1/4$, yielding 50% Bell acceptance for the partial analyzer before additional optical and detector losses. With unit visibility and correct decoding, each accepted cell has fidelity one. Swapping the bits leaves $I$ for the $\Psi^-$ case and a residual $XZ$ for $\Psi^+$. The latter preserves the $Y$ eigenvalue and reverses the $X$ and $Z$ eigenvalues. The partial-analyzer mean is then $2/3$ under the stipulated sampling. This is a fault signature for the toy circuit rather than a measured channel result. [Reproducible browser model](../website/research-vi-teleportation-workbench.js)

## Hardware acceptance plan

1. **Component qualification.** Establish preparation and readout error, entanglement quality, timing overlap, detector background and drift before integrating feed-forward.
2. **Timing validation.** Verify the association of detector events with the intended trial. Sweep the receiver delay and validate the correction window. Inject missing labels, late packets and duplicate identifiers. Each fault needs a recorded outcome under the declared scoring policy.
3. **Blinded comparison.** Randomize the six preparation states, conceal their labels from the receiver and score independently. Publish all attempt counts, acceptance by input and Bell label, conditional fidelity with uncertainty, and the independently calibrated classical comparator. Freeze stopping, exclusions and analysis before data collection.
4. **Independent repeat.** Repeat with independent calibration and, for a distributed claim, a second link condition. Report accepted rates and latencies alongside fidelity.

The $2/3$ deterministic measure-and-prepare reference is for a single unknown input drawn from a uniform pure-qubit ensemble or the equivalent six-state ensemble. A heralded claim requires a comparator matched to its preparation, side information, loss and acceptance rules. Counts and modeled scores do not certify a device. [Reference derivation](research_vi_teleportation.md#isotropic-noise-and-the-classical-benchmark)

## Configuration and system budgets

| Configuration | Defensible research scope | Readiness criterion |
| --- | --- | --- |
| T-1 / T-2 laboratory pair | Integrated photonic transfer bench with a timed receiver | Reproducible feed-forward benchmark on concealed inputs. |
| QTD-7A single-node concept | Packaging, timing, control and inert-artifact metrology | Independent evidence for each packaged subsystem and the declared replication task. |
| QB-∞ dual-node concept | Remote network with distinct quantum distribution and classical feed-forward paths | Measured entanglement rate, memory and link losses, timing margin, and replicated remote fidelity. |

For an assumed classical description of $N$ bits and usable line rate $R$, the transmission-only duration is $N/R$. A separate conditional heat floor for erasing $N$ bits is $N k_B T\ln 2$, under the idealized assumptions of one irreversible erasure per bit in contact with a bath at temperature $T$. For $10^{18}$ bits, $10^{13}$ bits/s and 310 K, these give about 27.78 h and 0.00297 J respectively. The description size is stipulated. This calculation provides neither the information content of a person nor acquisition, fabrication or total facility energy. Actual irreversible operations and efficiencies must be counted independently. Fusion, holographic interfaces, and classical processors would need separate performance models. A direct optical link's loss and repeater assumptions belong to the quantum network budget. [Landauer, 1961](https://doi.org/10.1147/rd.53.0183) · [Pirandola et al., 2017](https://doi.org/10.1038/ncomms15043)

Classical reconstruction may be benchmarked on inert artifacts using independently measured geometry and function. Tomography and no-cloning constrain what an unknown single quantum specimen can supply. Quantum-state transfer and successful artifact replication would leave continuity of subjective experience unresolved. A human reconstruction or transport procedure is outside this laboratory program. [Wootters and Zurek, 1982](https://doi.org/10.1038/299802a0) · [Conscious access study](research_vi_teleportation.md#a-proposed-measurement-of-observer-access)
