import unittest

from benchmark import run


class BenchmarkTests(unittest.TestCase):
    def test_reproducibility(self):
        self.assertEqual(run(42, 100), run(42, 100))

    def test_expected_synthetic_improvement(self):
        result = run(42, 1000)
        self.assertGreater(result["paired_improvement"], 0)
        self.assertGreater(result["paired_standard_error"], 0)

    def test_invalid_episode_count(self):
        with self.assertRaises(ValueError):
            run(42, 1)

if __name__ == "__main__":
    unittest.main()
