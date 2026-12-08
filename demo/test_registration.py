import unittest

from registration import normalize_name


class NormalizeNameTests(unittest.TestCase):
    def test_collapses_whitespace(self):
        self.assertEqual(normalize_name("  Ada\t  Lovelace  "), "Ada Lovelace")

    def test_preserves_accents_and_case(self):
        self.assertEqual(normalize_name("  Ľudovít   Štúr  "), "Ľudovít Štúr")
