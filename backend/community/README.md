# Forum and article comments

Workers Static Assets serves the site from `dist`. The Worker routes `/api/community/*` through a private VPC Service to the GCP community service, which listens on `127.0.0.1:8791`. Both use the same `COMMUNITY_PROXY_KEY`, stored on GCP in `/etc/sakura-community.env`.

The forum lists topics in five boards. Readers can create a username and password, with an optional one-time invite code for the invited-member badge. Contribution levels count published messages. The site owner has a dedicated badge. Authors can edit or delete their own topics, comments and replies. The site owner can manage all published messages from the forum. The [staff dashboard](https://objectnotfound.top/admin/) lists registered members by display name or ID. A site owner can grant or revoke an administrator role. Administrators can suspend or restore ordinary accounts, resolve reports on ordinary posts, remove those posts and issue invitations. Only the site owner can edit another person’s post, change roles or inspect the staff log. Changing access invalidates the affected sessions. Removing a role revokes unused codes issued by that member.

Existing invite-only accounts retain their previous permissions. To delegate management, sign in as the owner, choose Members, find the account, and select Grant admin access. Invitations expire in 24 hours, are single-use and confer a badge only. The API checks the current database role on every request. It never grants rights based on the display name or a browser flag.

The English and Chinese editions of a given article use the same thread. Drafts stay in the browser until submission or removal. A timeout in the community API leaves static pages available.

The reading profile shares the account session and SQLite database. Install `reader.py` and `reader_topics.json` alongside `server.py` when deploying. Startup creates the reader tables for existing accounts. An account can follow topics and bookmark articles from either language edition. The optional timer sends cumulative checkpoints for a visit so duplicate or out-of-order deliveries count once. Clearing history invalidates outstanding checkpoints and preserves bookmarks and topics.

The signed-in home page ranks the current language's static article index using followed topics, saved articles and recent active reading. Indexes are built with the site. The public home page is served as static HTML while member data loads or when the service is offline.

The service hashes passwords with scrypt and stores session tokens as hashes. Browsers hold the session in a Secure, HttpOnly cookie. Sessions last 30 days, can renew in the final 7 days, and expire at most 90 days after sign-in. Logout revokes the token in SQLite.

Email verification is optional. When SMTP is configured, new registrations require an email address and a six-digit code; codes expire after 10 minutes, allow five attempts, and are rate-limited per visitor and per address. Signed-in members can bind or change an email from the account page. When SMTP is not configured, the registration form stays in username/password mode and `/config` reports `emailRequired: false`.

The account page is available at `/account/` and `/zh/account/`. Signed-in members can change their display name and password; a password change signs out other sessions. A new super administrator signs in with the temporary password, then enters a private activation code and sets a new password. The service accepts the activation code once, for up to 24 hours, and issues the first session after activation.

## Reports

Signed-in readers can report another member’s public post or comment. POST `/entry/report` takes `id`, `revision` and `reason`. The service accepts at most 12 new reports per account per hour and deduplicates by member, post and revision. Reports do not automatically hide messages.

The site owner can open `/zh/forum/#moderation` and filter pending reports. GET `/moderation?reports=1` includes grouped reasons without reporter details. POST `/entry/resolve` takes `id`, `revision` and `through` to keep the post and clear only reports already seen. Edits preserve reports, and deleting a post clears them. The service creates this table at startup. Back up SQLite before updating.

## GCP service

Sakura uses the optional [local answer service](../search/README.md). The Worker forwards the session cookie only to this community gateway. The gateway checks current invitations and manager roles, reads the approved post revision itself and sends no cookies to the model. Only the site owner can bind an immediately consumed invitation or revoke a manually bound one. Members who signed up with a code keep that original status. Suggestions cannot change a post or send a reply.

Use Python 3.10 or later with SQLite support. Create a system user and group named `sakura-community`. Install `server.py`, `reader.py`, `reader_topics.json` and [sakura_metrics.py](../sakura_metrics.py) in `/opt/sakura-community` and `sakura-community.service` under `/etc/systemd/system`. Create `/etc/sakura-community.env` with mode `0600`, containing `COMMUNITY_PROXY_KEY` set to a random secret of at least 32 characters. Run `systemctl daemon-reload` and `systemctl enable --now sakura-community`. Systemd sets up the state directory at `/var/lib/sakura-community`.

The 16 HTTP workers share up to 12 slots for public topic and post reads. Those reads wait up to 20 ms for a slot, then return HTTP 503 with `Retry-After: 1` and `Cache-Control: no-store`. The socket backlog is 32. At the HTTP worker limit, the accept loop waits up to 150 ms for a worker before closing an extra connection without reading headers. The private assistant gateway retains two slots with first-in, first-out handoff. An authenticated POST can wait up to 600 ms and a GET up to 20 ms. A full queue returns `busy`. The wait is deducted from the socket timeout and requests are not retried. See [rollout and minute metrics](../operations.md) for service upgrades, resource limits and log interpretation.

To enable email verification, add these variables to the same environment file and restart the service:

```sh
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=...
SMTP_PASSWORD=...
SMTP_FROM="objectnotfound <no-reply@example.com>"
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

## Messages and invitations

Messages publish as soon as the server accepts their title and body. The server checks new and edited text for personal insults, threats, explicit solicitations and offers of pirated material. A rejection returns HTTP 422 with a category that the browser translates for the reader. The same rules apply to the site owner. Automated keyword checks cover the expressions in the rules.

A signed-in author or the site owner can edit or delete a published entry. Edits carry the last known revision. A concurrent change returns HTTP 409. Deletion clears the text. A deleted topic with surviving replies remains readable and closes to new replies. At startup the service applies the text rules to legacy pending entries. Previously hidden entries stay hidden.

Use Posts and reports in the dashboard to open the forum moderation list. The following commands issue a registration invite or grant invite management to a named member.

```sh
sudo -u sakura-community sh
export COMMUNITY_DB=/var/lib/sakura-community/community.sqlite3
umask 077
python3 /opt/sakura-community/server.py invite
python3 /opt/sakura-community/server.py grant-admin 'SakuraObjectNotFound'
exit
```

Share the one-time code privately. Pass a display name to `invite` to issue a code for a reserved legacy account that is setting up a password. An existing legacy session can also set up a username and password from the forum. To back up a live database, use SQLite's backup command or its backup API.
