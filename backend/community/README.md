# Forum and article comments

Workers Static Assets serves the site from `dist`. The Worker routes `/api/community/*` through a private VPC Service to the GCP community service, which listens on `127.0.0.1:8791`. Both use the same `COMMUNITY_PROXY_KEY`, stored on GCP in `/etc/sakura-community.env`.

The forum lists topics in five boards. Readers can create a username and password, with an optional one-time invite code for the invited-member badge. Contribution levels count approved topics, comments, and replies. Signed-in readers can submit content for review. Administrators can review submissions and create 24-hour invite codes from the forum or use SSH.

The English and Chinese editions of a given article use the same thread. Drafts stay in the browser until submission or removal. A timeout in the community API leaves static pages available.

The reading profile shares the account session and SQLite database. Install `reader.py` and `reader_topics.json` alongside `server.py` when deploying. Startup creates the reader tables for existing accounts. An account can follow topics and bookmark articles from either language edition. The optional timer sends cumulative checkpoints for a visit so duplicate or out-of-order deliveries count once. Clearing history invalidates outstanding checkpoints and preserves bookmarks and topics.

The signed-in home page ranks the current language's static article index using followed topics, saved articles and recent active reading. Indexes are built with the site. The public home page is served as static HTML while member data loads or when the service is offline.

The service hashes passwords with scrypt and stores session tokens as hashes. Browsers hold the session in a Secure, HttpOnly cookie. Sessions last 30 days, can renew in the final 7 days, and expire at most 90 days after sign-in. Logout revokes the token in SQLite.

Email verification is optional. When SMTP is configured, new registrations require an email address and a six-digit code; codes expire after 10 minutes, allow five attempts, and are rate-limited per visitor and per address. Signed-in members can bind or change an email from the account page. When SMTP is not configured, the registration form stays in username/password mode and `/config` reports `emailRequired: false`.

The account page is available at `/account/` and `/zh/account/`. Signed-in members can change their display name and password; a password change signs out other sessions. A new super administrator signs in with the temporary password, then enters a private activation code and sets a new password. The service accepts the activation code once, for up to 24 hours, and issues the first session after activation.

## GCP service

Use Python 3.10 or later with SQLite support. Create a system user and group named `sakura-community`. Install `server.py` in `/opt/sakura-community` and `sakura-community.service` under `/etc/systemd/system`. Create `/etc/sakura-community.env` with mode `0600`, containing `COMMUNITY_PROXY_KEY` set to a random secret of at least 32 characters. Run `systemctl daemon-reload` and `systemctl enable --now sakura-community`. Systemd sets up the state directory at `/var/lib/sakura-community`.

To enable email verification, add these variables to the same environment file and restart the service:

```sh
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=...
SMTP_PASSWORD=...
SMTP_FROM="Java AI Notes <no-reply@example.com>"
# Optional: SMTP_SSL=1 for implicit TLS on port 465.
# Optional: SMTP_STARTTLS=0 to disable STARTTLS on port 25.
```

The service adds `users.email`, `users.email_verified`, and the `email_codes` table on startup. The changes are idempotent. To migrate a running database before replacing the service, run:

```sh
sudo -u sakura-community COMMUNITY_DB=/var/lib/sakura-community/community.sqlite3 \
  python3 /opt/sakura-community/migrate_email.py
```

The script writes a timestamped backup next to the database before altering it.

Bind a VPC Service targeting the loopback listener as `COMMUNITY_BACKEND` and set `COMMUNITY_ORIGIN` to `http://127.0.0.1:8791`. Use the same shared secret on the gateway and server.

## Moderation

Run these commands on the GCP server as an administrator. Replace the display name and post IDs with the intended values. Run the SQLite commands as the service user to preserve ownership of the database and its journal files.

```sh
sudo -u sakura-community sh
export COMMUNITY_DB=/var/lib/sakura-community/community.sqlite3
umask 077
python3 /opt/sakura-community/server.py invite
python3 /opt/sakura-community/server.py grant-admin 'SakuraObjectNotFound'
python3 /opt/sakura-community/server.py pending
python3 /opt/sakura-community/server.py approve 12
python3 /opt/sakura-community/server.py hide 12
exit
```

Share the one-time code privately. Pass a display name to `invite` to issue a code for a reserved legacy account that is setting up a password. An existing legacy session can also set up a username and password from the forum. To back up a live database, use SQLite's backup command or its backup API.
