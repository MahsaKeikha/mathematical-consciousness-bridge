# Research VI | Quantum Bridge

**Engineering protocol for a two-station quantum teleportation demonstrator**

[Interactive machine and link budget](https://mahsakeikha.github.io/mathematical-consciousness-bridge/research-vi-quantum-bridge.html) · [Teleportation and conscious access](research_vi_teleportation.md)

![Concept view of a two-station quantum-state transfer facility](../website/assets/research-vi/quantum-bridge/facility.webp)

*AI-generated concept illustration. The document specifies a proposed demonstrator and an analytic link model. It reports no hardware measurements.*

For the photonic subsystem inventory and correction-fault matrix, see the [Quantum Transport System build reference](research_vi_quantum_transport_system.md).

## 1. Demonstrator objective

Transfer an independently prepared unknown polarization qubit to a remote physical carrier by using a shared entangled pair, a Bell measurement, and feed-forward. Score the remote output against blinded test inputs. Record the fraction of attempted trials that produced accepted outputs, the fidelity conditional on acceptance, and the time between Bell detection and correction. These metrics answer different questions and must have explicit denominators. Controlled state transfer has experimental precedents in metropolitan fiber and a ground-to-satellite link. Those demonstrations motivate the architecture. Their performance cannot be substituted for measurements of this design. [Bennett et al. (1993)](https://doi.org/10.1103/PhysRevLett.70.1895) · [Valivarthi et al. (2016)](https://doi.org/10.1038/nphoton.2016.180) · [Ren et al. (2017)](https://doi.org/10.1038/nature23675)

## 2. Endpoint and control architecture

```mermaid
flowchart LR
    E[Entangled-pair source] --> A[Bell analyzer at A]
    E --> B[Output carrier at B]
    Q[Unknown input] --> A
    A --> C[Classical Bell outcome and trial ID]
    C --> F[Feed-forward correction]
    B --> F
    F --> V[Independent output verification]
```


| Subsystem | Function | Verification before integration |
| --- | --- | --- |
| Entangled resource | Prepare a pair and deliver one carrier to each station | Characterize pair availability, transmission, and entanglement independently of the input labels. |
| Endpoint A | Prepare the test input and measure jointly with the local entangled carrier | Verify input preparation, photon indistinguishability, Bell-label accuracy, and timing windows. |
| Outcome link | Send the Bell label with trial identity and validity information | Measure end-to-end latency and confirm how missing, duplicate, or mismatched records are handled. |
| Endpoint B | Hold the output carrier, apply the prescribed correction, and measure the result | Characterize storage or delay, correction fidelity, readout and detector dark counts. |
| Supervisory controller | Sequence attempts, record provenance and inhibit invalid outputs | Test failure paths independently of the scientific scoring pipeline. |

For an ideal Bell pair and arbitrary pure qubit input, the Bell outcome determines one of four Pauli corrections. The ideal circuit admits all four outcomes. A conventional passive linear-optical analyzer without ancillary resources has a 50% maximum unambiguous Bell discrimination efficiency under the standard dual-rail assumptions. The worked link budget uses this factor as an idealized acceptance parameter and supplies no theory of real detector performance. A herald-before-input design needs an independently validated resource herald that preserves the output carrier. Delayed coincidence identification alone does not provide that event-ready capability. The state-cycle simulator assumes resource availability has been declared before an input is consumed. [Calsamiglia and Lütkenhaus (2001)](https://doi.org/10.1007/s003400000484) · [Circuit derivation](research_vi_teleportation.md#protocol-and-receiver-state)

Each attempted trial receives a unique identifier. The controller records preparation, entanglement herald, Bell result, feed-forward, and verification status with timestamps. A missing resource herald stops the attempt before measurement in the stated architecture. A missing classical result after Bell measurement invalidates scored transfer. The consumed input generally cannot be restored. Independent equipment interlocks are outside the supervisory software loop. The browser state machine is a research model and does not drive equipment.

## 3. Analytic link budget

For fiber length $L$ in kilometres, attenuation $a$ in dB/km and lumped coupling loss $b=0.5$ dB, use

$$
\eta(L)=10^{-(aL+b)/10},\qquad
R_{\mathrm{accept}}=r_0 p_{\mathrm{local}}p_{\mathrm{BSM}}\eta(L).
$$

The example fixes repetition rate $r_0=1000$ attempts/s, local availability $p_{\mathrm{local}}=0.10$, and Bell acceptance $p_{\mathrm{BSM}}=0.50$. The product assumes independent factors, sufficient pipelining and storage, and a usable classical result on accepted attempts. The estimate excludes spurious heralds, detector dead time, dark counts, and memory contention.

The memory model assumes the resource is present before the Bell event. During the hold for feed-forward, use classical propagation at 200,000 km/s and controller overhead of $0.20$ ms. With hold $t=0.20+L/200$ ms, initial visibility $v_0=0.95$, and an adjustable isotropic decay time $T_m$, the example gives

$$
v(t)=v_0\exp(-t/T_m),\qquad
F_{\mathrm{cond}}=\frac{1+v(t)}2.
$$

The visibility law treats errors as isotropic. A physical memory may instead require input-dependent loss, dephasing, nonstationary error, and device-specific characterization. At $L=50$ km, $a=0.20$ dB/km, and $T_m=2$ ms, the model gives $t=0.45$ ms, transmission approximately $8.91\%$, an accepted rate of $4.456$ trials/s, and conditional fidelity approximately $87.9\%$. These are predictions under the declared parameters. [Browser implementation](../website/research-vi-quantum-bridge.js)

## 4. Validation gates

1. **Circuit verification.** Simulate the six Pauli eigenstates, score all four Bell outcomes, and verify ideal unit fidelity after correction. Run separately declared noise models and record selective losses.
2. **Single-site characterization.** Randomize input preparation labels, calibrate state preparation and measurement, then freeze the scoring protocol. Report the number of attempts, accepted outcomes by input label, and confidence intervals for the agreed fidelity and acceptance estimands.
3. **Two-site integration.** Measure loss, memory behavior and timing independently. Run the same frozen analysis at a second distance. Inject missing heralds, delayed messages, and inconsistent trial identifiers in a simulated or controlled commissioning environment. A failure must leave an auditable record without an accepted output.
4. **Independent replication.** Confirm the accepted-event accounting and repeat the comparison on independently collected data. Report deviations from the toy link budget before changing its parameters.

The deterministic $2/3$ measure-and-prepare reference assumes one unknown pure input per trial, a uniform pure ensemble or six equally weighted Pauli eigenstates, and a scored output on every trial. A heralded benchmark requires a matched input prior, resource constraints and acceptance rule. Report acceptance by input, conditional fidelity, and the performance of an independently calibrated feasible classical strategy under the same rules. A nominal crossing of $2/3$ in the link calculator is a model comparison and does not certify the device. [Benchmark derivation](research_vi_teleportation.md#isotropic-noise-and-the-classical-benchmark)

## 5. Scaling, reconstruction and spacetime

Ideal independent teleportation of $n$ accessible qubits consumes $n$ shared Bell pairs and $2n$ classical bits. This resource count assumes coherent access to the input registers. For independent identical per-qubit fidelity $f$ on product inputs, global fidelity is $f^n$. At $f=0.999$ and $n=1000$ it is about $0.368$. That calculation does not model correlated errors or entangled inputs. A scalable architecture needs validated logical error rates, memory and network capacity. The no-cloning theorem prevents perfect copying of a single arbitrary unknown state, and tomography characterizes an ensemble using repeated preparations. [Wootters and Zurek (1982)](https://doi.org/10.1038/299802a0)

| Route | Physical claim | Required evidence |
| --- | --- | --- |
| Quantum-state transfer | Recover a state on an existing remote carrier | Blind channel benchmark with acceptance, latency and fidelity reported. |
| Classical reconstruction | Fabricate an approximation from measurements and destination feedstock | Independent metrology of geometry and function on inert artifacts. |
| Spacetime transport | Move the original object along a proposed shortcut | A physically admissible metric and stress-energy model, bounded tidal effects, stability and a credible causal account. |
| Consciousness continuity | A first-person experience persists across a proposed transfer | An operational criterion with predictions distinguishable from structural similarity, memory reports or behavioral imitation. No validated criterion is supplied by the qubit protocol. |

Fusion power, plasma computation and visualization can be proposed as separate subsystems. Adding energy does not create a state-transfer channel or determine the stress-energy tensor of a traversable geometry. A higher-dimensional hypothesis would need a specified coupling and a prediction that distinguishes it from ordinary propagation or conventional noise. The present hardware program concerns quantum carriers and inert artifacts. [Morris and Thorne (1988)](https://doi.org/10.1119/1.15620) · [Ford and Roman (1996)](https://doi.org/10.1103/PhysRevD.53.5496)

## 6. Conscious access as a separate study

An output qubit can change the information available to a decoder, and the decoded result can change what is displayed to a participant. Report device discrimination and participant performance separately. A yoked display control can keep the visible input constant while the origin of a displayed bit varies. A separate causal-response study might compare systems under prespecified reversible interventions. Similarity in those responses is a measured property of the chosen representation. The continuity of a subject's experience requires an independently justified criterion. [Observer study protocol](research_vi_teleportation.md#a-proposed-measurement-of-observer-access)
