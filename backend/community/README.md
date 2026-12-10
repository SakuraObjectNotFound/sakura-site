# Forum and article comments

Pages serves the site from `dist`. Pages Functions handles only `/api/community/*`. The community service runs on GCP and listens on `127.0.0.1:8791`. Cloudflare Tunnel maps a dedicated HTTPS hostname to this listener. The production Pages secrets `COMMUNITY_ORIGIN` and `COMMUNITY_PROXY_KEY` set that hostname and the shared secret. The GCP service reads the same key from `/etc/sakura-community.env`.

The API returns public topics and approved posts. An admin issues one-time invites that expire after 24 hours. Signed-in readers can submit topics, comments, and replies. Reviews are handled through SSH. The English and Chinese editions of a given article use the same thread. Drafts stay in the browser until submission or removal. A timeout in the community API leaves static pages available.

## GCP service

Use Python 3.10 or later with SQLite support. Create a system user and group named `sakura-community`. Install `server.py` in `/opt/sakura-community` and `sakura-community.service` under `/etc/systemd/system`. Create `/etc/sakura-community.env` with mode `0600`, containing `COMMUNITY_PROXY_KEY` set to a random secret of at least 32 characters. Run `systemctl daemon-reload` and `systemctl enable --now sakura-community`. Systemd sets up the state directory at `/var/lib/sakura-community`.

Set the Tunnel origin to `http://127.0.0.1:8791` and keep the listener on loopback. Store the hostname as an HTTPS origin in Pages. Use the same shared secret in Pages and on the server, then deploy the Pages project.

## Moderation

Run these commands on the GCP server as an administrator. Replace the display name and post IDs with the intended values. Run the SQLite commands as the service user to preserve ownership of the database and its journal files.

```sh
sudo -u sakura-community sh
export COMMUNITY_DB=/var/lib/sakura-community/community.sqlite3
umask 077
python3 /opt/sakura-community/server.py invite 'Reader'
python3 /opt/sakura-community/server.py pending
python3 /opt/sakura-community/server.py approve 12
python3 /opt/sakura-community/server.py hide 12
exit
```

Share the one-time code privately. To back up a live database, use SQLite's backup command or its backup API.
