import unittest
from copy import deepcopy
from ppp_live_catalog_proof import (
    MAP, Invalid, read_map, clover_offers, mobile_offers, differences, cents, TARGETS,
)

MAPPING = {s: "c" + str(i) for i, s in enumerate(TARGETS)}

def fixtures():
    live = {"categories": [{"id": "cat"}],
            "items": [{"id": MAPPING["7up"], "price": 300, "available": True,
                       "categoryIds": ["cat"], "modifierGroupIds": ["g", "suggested"]}],
            "modifierGroups": [
                {"id": "g", "name": "Size", "min": 1, "max": 2,
                 "modifiers": [{"slug": "small", "price": 0, "available": True},
                               {"slug": "large", "price": 100, "available": False}]},
                {"id": "suggested", "name": "Boissons suggérées", "min": 0, "max": 1,
                 "modifiers": [{"slug": "soda", "price": 300, "available": True}]},
            ]}
    mobile = {"categories": [{"id": "site-cat"}],
              "items": [{"id": "7up", "categoryId": "site-cat", "price": 3,
                         "orderable": True, "modifierGroups": [
                             {"id": "g", "required": True, "min": 1, "max": 1,
                              "choices": [{"id": "small", "priceDelta": 0}]}]}]}
    return live, mobile

def compare(live, mobile):
    return differences(clover_offers(live, MAPPING)[0], mobile_offers(mobile)[0], MAPPING)

class ProofTests(unittest.TestCase):
    def test_actual_mapping_is_one_to_one_and_has_controls(self):
        mapping = read_map(MAP.read_text())
        self.assertGreaterEqual(len(mapping), len(TARGETS))

    def test_exact_parity_excludes_suggestions_and_unavailable_options(self):
        self.assertEqual(compare(*fixtures()), [])

    def test_noel_absent_from_clover_but_offered_mobile(self):
        live, mobile = fixtures()
        mobile["items"].append(dict(mobile["items"][0], id="service-traiteur-noel", price=434.88))
        self.assertEqual(compare(live, mobile), ["unexpected_offer:service-traiteur-noel"])

    def test_price_and_modifier_drift(self):
        live, mobile = fixtures()
        mobile["items"][0]["price"] = 3.01
        mobile["items"][0]["modifierGroups"][0]["choices"][0]["priceDelta"] = 1
        self.assertEqual(compare(live, mobile), ["price:7up", "options:7up"])

    def test_categoryless_offer_is_not_expected(self):
        live, mobile = fixtures()
        live["items"].append(dict(live["items"][0], id=MAPPING["service-traiteur-noel"],
                                  categoryIds=[]))
        self.assertEqual(compare(live, mobile), [])

    def test_missing_expected_offer(self):
        live, mobile = fixtures()
        live["items"].append(dict(live["items"][0], id=MAPPING["clean-water"]))
        self.assertEqual(compare(live, mobile), ["missing_offer:clean-water"])

    def test_duplicates_and_empty_payload_fail_closed(self):
        live, mobile = fixtures()
        mobile["items"].append(deepcopy(mobile["items"][0]))
        with self.assertRaises(Invalid):
            mobile_offers(mobile)
        live["items"] = []
        with self.assertRaises(Invalid):
            clover_offers(live, MAPPING)

    def test_unknown_category_and_group_fail_closed(self):
        live, mobile = fixtures()
        live["items"][0]["categoryIds"] = ["not-known"]
        with self.assertRaises(Invalid):
            clover_offers(live, MAPPING)
        live, mobile = fixtures()
        live["items"][0]["modifierGroupIds"] = ["not-known"]
        with self.assertRaises(Invalid):
            clover_offers(live, MAPPING)

    def test_money_exact_cents(self):
        self.assertEqual(cents(434.88), 43488)
        with self.assertRaises(Invalid):
            cents(1.001)
        with self.assertRaises(Invalid):
            cents(True)

    def test_unmapped_mobile_offer_is_not_silently_ignored(self):
        live, mobile = fixtures()
        mobile["items"].append(dict(mobile["items"][0], id="unknown"))
        self.assertEqual(compare(live, mobile), ["unmapped_mobile_count:1"])

if __name__ == "__main__":
    unittest.main()
