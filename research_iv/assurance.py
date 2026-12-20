"""Discrete scalar safety filter for a bounded integrator, simulation only."""
import math


def filter_action(x, proposed, dt, lower, upper, limit, disturbance):
    """Return a feasible action or None if no robust one-step action exists.

    Model: x_next = x + dt*u + w, abs(w) <= disturbance.
    None requires external fault handling, not an assumed safe stop.
    """
    values = (x, proposed, dt, lower, upper, limit, disturbance)
    if not all(math.isfinite(v) for v in values):
        return None
    if dt <= 0 or lower > upper or limit < 0 or disturbance < 0:
        return None
    if not lower <= x <= upper:
        return None
    lo = max(-limit, (lower + disturbance - x)/dt)
    hi = min(limit, (upper - disturbance - x)/dt)
    if lo > hi:
        return None
    return min(hi, max(lo, proposed))

def brier_score(probabilities, outcomes):
    """Evaluate probabilistic failure predictions against independent labels."""
    p, y = list(probabilities), list(outcomes)
    if not p or len(p) != len(y):
        raise ValueError("Matched nonempty observations required")
    if any(not 0 <= v <= 1 for v in p) or any(v not in (0,1) for v in y):
        raise ValueError("Invalid probability or binary outcome")
    return sum((a-b)**2 for a,b in zip(p,y))/len(p)
