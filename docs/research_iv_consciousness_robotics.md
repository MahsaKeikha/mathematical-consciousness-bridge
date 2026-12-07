# Research IV: Consciousness Robotics and Physical AI

## Scientific charter

Research IV extends Research II (P1-P100) and Research III (the Consciousness Evidence Profile) into embodied systems. Its goal is to establish falsifiable functional claims, not to assert machine experience. Novelty and superiority remain hypotheses pending literature comparison and independent replication.

## 1. Formal architecture

Let x_t be physical state, y_t sensor observations, a_t applied action, m_t internal memory, b_t a belief distribution over world and body states, and q_t a calibrated estimate of task failure. A policy proposes u_t from (b_t,m_t,q_t). An independent safety supervisor maps u_t to a_t or requests a verified fallback. All interventions and timestamps are logged.

Separate world dynamics, body dynamics, sensor integrity, inference, memory, metacognition, planning and actuation. A language report is an observable output, not privileged evidence of experience.

## 2. Embodied sufficiency and causal self-models

For a declared descriptor D and independently measured functional target T, test the null that the conditional law of T given the full experimental condition Z depends only on D(Z). This is the robotic application of P19. Randomize interventions on body dynamics, observation channels and memory. Compare descriptor-matched regimes using independently measured recovery, prediction error and task success. A rejection establishes descriptor inadequacy under the stated assumptions, not consciousness.

Candidate descriptors include instantaneous observation, recurrent state, explicit body model, and calibrated uncertainty. Freeze the descriptor family before certification. Use P96-P100 only when their selection, dependence and fresh-round assumptions are satisfied.

[RIV-04 offers a synthetic attribution benchmark](research_iv_probe_identification.md) in which passive observations cannot distinguish body offset from environment offset. Selective, sham, and reversed probes test the effect of measurement identifiability and calibration on functional attribution.

## 3. Functional evidence profile

Report a vector rather than a consciousness score:
- Body-model prediction error under held-out actuator perturbations.
- Self versus external causal attribution accuracy under randomized interventions.
- Metacognitive calibration using Brier score and reliability curves.
- Memory-dependent transfer under matched current observations.
- Recovery time and constraint violations under distribution shift.
- Evidence provenance, uncertainty, validation domain and allowed claim.

A failed sensor or missing evidence triggers abstention. No functional result identifies phenomenal experience without additional independently justified bridge assumptions.

## 4. Runtime assurance

For control-affine dynamics dx/dt = f(x)+g(x)a, define a safe set h(x)>=0. Under appropriate regularity, feasibility and initial-state assumptions, enforcing L_f h + L_g h a >= -alpha(h) gives a forward-invariance condition. This nominal result is not a hardware safety certificate. Account for estimation error, actuator limits, delay and model mismatch; use a verified fallback when feasible, and independent emergency stop hardware. A zero command is not universally safe.

Safety authority is separate from the learned policy. Neither self-reports nor task rewards may override it. Human trials require applicable ethics review, risk assessment and consent.

## 5. Experimental program

| Experiment | Intervention | Primary endpoint | Comparator |
| --- | --- | --- | --- |
| E1 | Random actuator gain | Held-out prediction error | Reactive policy |
| E2 | External versus self-caused motion | Attribution accuracy | Recurrent policy |
| E3 | Sensor corruption | Brier score and selective risk | Uncalibrated policy |
| E4 | Memory reset | Transfer success | Matched memory-free policy |
| E5 | Unexpected obstacles | Constraint violations and recovery | Same policy without proposed supervisor, simulation only |
| E6 | New body morphology | Adaptation sample efficiency | Matched parameter-budget baseline |

Preregister seeds, episode budgets, effect sizes, exclusion rules and primary endpoints. Separate training, calibration and certification by independent episode or environment. Report uncertainty and all failures. Do not treat repeated time steps as independent samples. Match compute, sensing and training budgets.

## 6. Development milestones

1. Dependency-free reference benchmark and deterministic tests.
2. Continuous dynamics simulation with randomized physics and sensor faults.
3. ROS 2 interfaces and independent watchdog.
4. Hardware-in-the-loop validation with bounded actuator commands.
5. Controlled laboratory robot trials, then independent replication.
6. Public reproducibility package and manuscript.

## 7. Claim boundaries

Functional competence, causal self-modeling, calibrated uncertainty and phenomenal experience are distinct constructs. The first three can be operationalized and tested. The fourth remains an open scientific question. No universal ranking of robotics systems is justified by this specification.

## 8. Foundations

- Research II: [P100 sequential evidence](proposition_100_anytime_sequential_eprocess.md).
- Research III: [Consciousness Measurement Science](https://github.com/MahsaKeikha/consciousness-measurement-science).
- Ames et al., Control Barrier Function Based Quadratic Programs for Safety Critical Systems, IEEE TAC, 2017.
- Bongard, Zykov and Lipson, Resilient Machines Through Continuous Self-Modeling, Science, 2006.
- Butlin et al., Consciousness in Artificial Intelligence: Insights from the Science of Consciousness, 2023.

Status: research specification. No empirical or hardware validation is claimed.
