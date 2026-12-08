# Research V: TopoConscious AI

**Mahsa Keikha, PhD | Proposed research program**

## Scientific question
Does higher-order neural information topology improve intention decoding, embodied self-representation and safe adaptive agency beyond matched conventional models? This extends Research IV and the independently defined target and falsification framework of Research II. It does not establish subjective consciousness.

## Foundations
Reimann et al. (2017), [Cliques of Neurons Bound into Cavities Provide a Missing Link between Structure and Function](https://doi.org/10.3389/fncom.2017.00048), studied directed simplicial complexes in a reconstructed cortical microcircuit. Mathematical dimension is not physical spatial dimension. Brain-computer interfaces motivate a separate intention-to-action pathway; neural decoding is not evidence of consciousness.

## Architecture
Neural or artificial activity -> dynamic graph -> simplicial filtration -> persistent homology features -> intention decoder and embodied state estimator -> safety-filtered controller -> robotic arm -> sensory feedback.

Define a weighted graph G(t) from a preregistered connectivity estimator, with a directed flag complex or explicitly declared undirected approximation K(t,a) at filtration threshold a. Compute persistence diagrams and Betti curves in feasible dimensions (initially 0, 1, 2). Compare topology features with matched graph and signal statistics. Estimate latent body parameters separately from environmental disturbances using randomized interventions.

## Six pillars
1. Topological neuroscience: dynamic connectivity, directed complexes, persistent homology.
2. Neural intention decoding: public motor imagery EEG, calibrated uncertainty and held-out subjects.
3. Embodied self-modeling: morphology, actuator parameters and body/world identification.
4. Neuromorphic intelligence: compare event-driven and conventional encoders under matched compute.
5. Sensorimotor agency: independently defined prediction, adaptation and control targets.
6. Safety: constrained control, independent runtime monitor, abstention and emergency stop.

## Experimental protocol
Start with public EEG motor imagery data (PhysioNet EEG Motor Movement/Imagery Dataset, https://physionet.org/content/eegmmidb/1.0.0/). Use subject-disjoint splits, fit preprocessing and filtration only on training data, and compare spectral/CSP, graph and topology-augmented decoders. Match capacity and compute; include shuffled connectivity and topology ablations. Report balanced accuracy, calibration, latency, confidence intervals and failure cases. Then evaluate simulated robotic manipulation under randomized actuator and environment changes; compare task success, recovery time, prediction error and constraint violations. Physical validation requires independent safety review; human experiments require appropriate ethics approval and consent.

## Falsification
Reject the claimed incremental benefit if preregistered held-out performance does not exceed matched baselines by a prespecified meaningful margin, or if improvements disappear under leakage controls. Do not interpret topology or behavioral competence as phenomenal experience. Use Research II's selection-valid and sequential evidence framework where assumptions hold.

## Status
Proposal only. No experiments, clinical validation, novelty claim or consciousness identification is asserted.

## Interventional agency extension

The [interventional agency benchmark](research_v_interventional_agency.md) establishes identifiability under a balanced synthetic probe design, demonstrates failure under unknown sensor offset, and specifies a prospective evaluation of topology features in a robotic simulator.
