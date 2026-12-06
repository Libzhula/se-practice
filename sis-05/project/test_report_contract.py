import unittest
from types import SimpleNamespace

import app

class ReportContractTests(unittest.TestCase):
    def test_R1_reject_noncanonical_dates_before_read(self):
        def unexpected_clock():
            self.fail("invalid input reached the report clock")
        tracker = SimpleNamespace(now=unexpected_clock)
        with self.assertRaises(app.Problem):
            app.Tracker.report(tracker, "20261029", "2026-10-29")

    def test_R2_report_query_must_contain_single_from_and_to(self):
        statuses, calls = [], []
        def report(*args):
            calls.append(args)
            return {}
        handler = app.make_handler(SimpleNamespace(report=report))
        request = SimpleNamespace(
            path="/api/report?from=2026-10-29&from=2026-10-30&to=2026-10-31",
            reply=lambda status, payload: statuses.append(status),
        )
        handler.do_GET(request)
        self.assertEqual(statuses, [400])
        self.assertEqual(calls, [])

