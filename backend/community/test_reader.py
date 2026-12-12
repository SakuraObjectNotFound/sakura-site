import sqlite3
import time
import unittest

import reader


class Rejected(Exception):
    def __init__(self, status, code):
        self.status, self.code = status, code


class ReaderTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.db.row_factory = sqlite3.Row
        self.db.executescript("CREATE TABLE users(id INTEGER PRIMARY KEY); INSERT INTO users VALUES (1),(2);")
        self.db.executescript(reader.SCHEMA)
        self.article = "reading:example"
        self.checkpoint = dict(member=1, epoch=1, article=self.article, visit="a"*32, started=int(time.time())-90)

    def write(self, action, **values):
        with self.db:
            return reader.update(self.db, 1, action, {"member": 1, **values}, Rejected)

    def test_retry_out_of_order_and_clear(self):
        with self.assertRaises(Rejected):
            self.write("time", **self.checkpoint, seconds=8)
        self.write("tracking", enabled=True)
        for seconds in [8, 21, 21, 14]:
            self.write("time", **self.checkpoint, seconds=seconds)
        self.write("bookmark", article=self.article, enabled=True)
        self.write("topic", topic="essays", enabled=True)
        item = reader.profile(self.db, 1)["items"][0]
        self.assertEqual(item["seconds"], 21)
        self.write("clear")
        after = reader.profile(self.db, 1)
        self.assertEqual(after["items"][0]["saved"], item["saved"])
        self.assertEqual(after["items"][0]["seconds"], 0)
        self.assertEqual(after["topics"], ["essays"])
        with self.assertRaises(Rejected):
            self.write("time", **self.checkpoint, seconds=31)

    def test_private_data_and_stale_identity(self):
        self.write("bookmark", article=self.article, enabled=True)
        self.assertEqual(reader.profile(self.db, 2)["items"], [])
        self.assertEqual(reader.profile(self.db, 1, "blog:example")["items"], [])
        with self.assertRaises(Rejected):
            self.write("bookmark", member=2, article=self.article, enabled=False)
        self.write("bookmark", article=self.article, enabled=False)
        self.assertEqual(reader.profile(self.db, 1)["items"], [])

    def test_pause_resume_and_time_bound(self):
        self.write("tracking", enabled=True)
        self.write("time", **self.checkpoint, seconds=21)
        self.write("tracking", enabled=False)
        self.write("tracking", enabled=True)
        with self.assertRaises(Rejected):
            self.write("time", **self.checkpoint, seconds=40)
        new = {**self.checkpoint, "epoch": 3, "visit": "b"*32}
        with self.assertRaises(Rejected):
            self.write("time", **new, seconds=86400)
        self.write("time", **new, seconds=8)
        self.assertEqual(reader.profile(self.db, 1)["items"][0]["seconds"], 29)


if __name__ == "__main__":
    unittest.main()
