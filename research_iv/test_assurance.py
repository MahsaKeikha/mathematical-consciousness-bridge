import unittest

from assurance import brier_score, filter_action


class AssuranceTests(unittest.TestCase):
    def test_disturbance_extremes(self):
        for x in (0, .25, .5, .75, 1):
            for proposal in (-10, 0, 10):
                u = filter_action(x, proposal, .1, 0, 1, 2, .05)
                self.assertIsNotNone(u)
                for w in (-.05, .05):
                    self.assertGreaterEqual(x+.1*u+w, -1e-12)
                    self.assertLessEqual(x+.1*u+w, 1+1e-12)
    def test_infeasible(self):
        self.assertIsNone(filter_action(0, 0, .1, 0, 1, 0, .1))
    def test_invalid(self):
        self.assertIsNone(filter_action(float("nan"), 0, .1, 0, 1, 2, 0))
    def test_brier(self):
        self.assertEqual(brier_score([0,1],[0,1]),0)
        self.assertEqual(brier_score([1,0],[0,1]),1)
