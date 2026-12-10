# Forum and article comments

Cloudflare Pages and Workers Static Assets each serve the site from `dist`. Both route `/api/community/*` to the GCP community service, which listens on `127.0.0.1:8791`. Pages reaches the service through its Tunnel hostname. Workers uses a private VPC Service. Both deployments use the same `COMMUNITY_PROXY_KEY` stored on GCP in `/etc/sakura-community.env`.

The forum lists topics in five boards. Readers can create a username and password, with an optional one-time invite code for the invited-member badge. Contribution levels count approved topics, comments, and replies. Signed-in readers can submit content for review. Administrators can review submissions and create 24-hour invite codes from the forum or use SSH.

The English and Chinese editions of a given article use the same thread. Drafts stay in the browser until submission or removal. A timeout in the community API leaves static pages available.

The service hashes passwords with scrypt and stores session tokens as hashes. Browsers hold the session in a Secure, HttpOnly cookie. Sessions last 30 days, can renew in the final 7 days, and expire at most 90 days after sign-in. Logout revokes the token in SQLite.

The account page is available at `/account/` and `/zh/account/`. A new super administrator signs in with the temporary password, then enters a private activation code and sets a new password. The service accepts the activation code once, for up to 24 hours, and issues the first session after activation.

## GCP service

Use Python 3.10 or later with SQLite support. Create a system user and group named `sakura-community`. Install `server.py` in `/opt/sakura-community` and `sakura-community.service` under `/etc/systemd/system`. Create `/etc/sakura-community.env` with mode `0600`, containing `COMMUNITY_PROXY_KEY` set to a random secret of at least 32 characters. Run `systemctl daemon-reload` and `systemctl enable --now sakura-community`. Systemd sets up the state directory at `/var/lib/sakura-community`.

Set the Tunnel origin to `http://127.0.0.1:8791` and keep the listener on loopback. For Pages, store the Tunnel hostname as the HTTPS `COMMUNITY_ORIGIN`. For Workers, bind a VPC Service targeting the listener as `COMMUNITY_BACKEND` and set `COMMUNITY_ORIGIN` to `http://127.0.0.1:8791`. Use the same shared secret on the gateway and server.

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
