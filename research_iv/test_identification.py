import unittest

from identification import exact_risks, robust_contrast_weight, simulate


class IdentificationTests(unittest.TestCase):
    def test_noiseless_contrast_and_no_information(self):
        self.assertEqual(exact_risks(1, 0)["calibrated"], 0)
        self.assertEqual(exact_risks(-1, 0)["calibrated"], 0)
        self.assertEqual(exact_risks(0, 0)["calibrated"], 0.5)

    def test_sham_and_reversal_distinguish_information_from_calibration(self):
        sham = exact_risks(0, 0.5)
        reverse = exact_risks(-1, 0.5)
        forward = exact_risks(1, 0.5)
        self.assertEqual(sham["calibrated"], sham["passive"])
        self.assertGreater(sham["nominal"], sham["passive"])
        self.assertAlmostEqual(reverse["calibrated"], forward["calibrated"])
        self.assertAlmostEqual(forward["calibrated"], 1 / 18)
        self.assertAlmostEqual(reverse["nominal"], 11 / 6)

    def test_simulated_risk_matches_derivation(self):
        for polarity in (1, 0, -1):
            exact = exact_risks(polarity, 0.5)
            for name, measured in simulate(polarity, 0.5).items():
                with self.subTest(polarity=polarity, estimator=name):
                    self.assertLess(abs(measured["mse"] - exact[name]), 5 * measured["standard_error"])

    def test_robust_choice_abstains_when_probe_sign_is_ambiguous(self):
        self.assertEqual(robust_contrast_weight(-0.2, 1, 0.5), 0)
        self.assertEqual(robust_contrast_weight(0, 1, 0), 0)

    def test_robust_choice_matches_minimax_grid(self):
        for lower, upper, noise in ((0.3, 1.2, 0), (0.3, 1.2, 0.9), (-1.2, -0.3, 0.5)):
            def worst_case(weight, lower=lower, upper=upper, noise=noise):
                return max((1 - weight * k)**2 / 2 + (weight * noise)**2 / 4 for k in (lower, upper))

            choice = robust_contrast_weight(lower, upper, noise)
            self.assertLessEqual(worst_case(choice), min(worst_case(i / 1000) for i in range(-2500, 2501)) + 1e-12)
            self.assertLess(worst_case(choice), 0.5)

    def test_invalid_parameters(self):
        with self.assertRaises(ValueError):
            exact_risks(1, -0.1)
        with self.assertRaises(ValueError):
            exact_risks(float("nan"), 1)
