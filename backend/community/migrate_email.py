#!/usr/bin/env python3
"""Add email verification storage to the community database.

Idempotent. Backs up the SQLite database before changing the schema.
Run as the service user so ownership stays correct.
"""

import os
import sqlite3
import sys
import time
from pathlib import Path

DB = Path(os.environ.get("COMMUNITY_DB", "/var/lib/sakura-community/community.sqlite3"))

if not DB.exists():
    sys.exit(f"database not found: {DB}")

backup = DB.with_name(DB.name + ".bak-" + time.strftime("%Y%m%d-%H%M%S"))
source = sqlite3.connect(DB, timeout=10)
target = sqlite3.connect(backup)
source.backup(target)
target.close()

with source:
    source.execute("PRAGMA foreign_keys=ON")
    columns = {row[1] for row in source.execute("PRAGMA table_info(users)")}
    if "email" not in columns:
        source.execute("ALTER TABLE users ADD COLUMN email TEXT")
    if "email_verified" not in columns:
        source.execute("ALTER TABLE users ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 0")
    source.execute(
        "CREATE TABLE IF NOT EXISTS email_codes ("
        "email TEXT PRIMARY KEY, code TEXT NOT NULL, expires INTEGER NOT NULL,"
        "attempts INTEGER NOT NULL DEFAULT 0, sent INTEGER NOT NULL)"
    )
    source.execute(
        "CREATE UNIQUE INDEX IF NOT EXISTS users_email ON users(email) WHERE email IS NOT NULL"
    )

columns = {row[1] for row in source.execute("PRAGMA table_info(users)")}
tables = {row[0] for row in source.execute("SELECT name FROM sqlite_master WHERE type='table'")}
source.close()

print(f"backup: {backup}")
print(f"users.email: {'email' in columns}")
print(f"users.email_verified: {'email_verified' in columns}")
print(f"email_codes: {'email_codes' in tables}")
