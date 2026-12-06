import io
import json
import sqlite3
import unittest
from types import SimpleNamespace

import app


class StorageFailureTests(unittest.TestCase):
    def exercise(self, method, error_type, expected_status):
        replies, logs = [], []

        def unavailable(*args):
            raise error_type('internal database details must not be returned')

        handler = app.make_handler(SimpleNamespace(employees=unavailable, start=unavailable))
        body = json.dumps({'employee_id': 1, 'description': 'Fictional task'}).encode()
        request = SimpleNamespace(
            path='/api/state' if method == 'GET' else '/api/start',
            headers={'Content-Type': 'application/json', 'Content-Length': str(len(body))},
            rfile=io.BytesIO(body),
            reply=lambda status, payload: replies.append((status, payload)),
            log_error=lambda *args: logs.append(args),
        )
        getattr(handler, 'do_' + method)(request)
        self.assertEqual(len(replies), 1)
        status, payload = replies[0]
        self.assertEqual(status, expected_status)
        self.assertIsInstance(payload['error'], str)
        self.assertTrue(payload['error'].strip())
        self.assertNotIn('internal database details', json.dumps(payload))
        self.assertTrue(logs)
        self.assertNotIn('internal database details', str(logs))

    def test_R3_get_storage_failure_returns_safe_json(self):
        for error_type, status in [(sqlite3.OperationalError, 503), (sqlite3.DatabaseError, 500)]:
            with self.subTest(error=error_type.__name__):
                self.exercise('GET', error_type, status)

    def test_R3_post_storage_failure_returns_safe_json(self):
        for error_type, status in [(sqlite3.OperationalError, 503), (sqlite3.DatabaseError, 500)]:
            with self.subTest(error=error_type.__name__):
                self.exercise('POST', error_type, status)
