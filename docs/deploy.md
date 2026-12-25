# Deploy

What runs is one container image ([ADR 0013](decisions/ADR-0013-one-image-from-ci.md)): FastAPI answers under `/api` and serves the built frontend under `/`, and the database built from `analysis/output/` is inside ([ADR 0010](decisions/ADR-0010-database-built-into-image.md)). The customer's raw data is not in it.

## Build

CI builds the image on every push to `main`, starts it, checks that it answers and publishes it as `ghcr.io/donutello/traffic-analytics:latest`. To build it yourself:

```sh
podman build -t traffic-analytics -f Containerfile .
```

## Run

```sh
podman run -d -p 127.0.0.1:8000:8000 ghcr.io/donutello/traffic-analytics:latest
```

If `SITE_SOCKET` names a socket file, the server listens on it in place of port 8000.

For HTTPS ([NFR5](requirements.md)) put a proxy in front, for example Caddy with `reverse_proxy 127.0.0.1:8000` under the domain's name.

## The preview on summit

The preview is at <https://traffic.bigness.dev>, published with the box's `site` tool, which also provides HTTPS. It should be the CI image:

```sh
podman pull ghcr.io/donutello/traffic-analytics:latest
podman save -o traffic.tar ghcr.io/donutello/traffic-analytics:latest
site push traffic --image traffic.tar --public --keep
site check traffic
```

**Until summit can run container images** (its `site-sync` fails on `newuidmap` for them), the same code is pushed as a directory:

```sh
(cd frontend && npm ci && npm run build)
D=$(mktemp -d)/traffic && mkdir -p $D/frontend $D/analysis $D/db
cp -r backend contract start.sh $D/ && cp -r analysis/output $D/analysis/ && cp -r frontend/dist $D/frontend/
DATABASE_PATH=$D/db/traffic.db uv run python -m backend.load
uv export --no-dev --no-hashes --frozen -o $D/requirements.txt
uv pip install -r $D/requirements.txt --target $D/vendor --python-version 3.14  # summit has Python 3.14, though the project itself pins 3.13
site push $D --public --keep --command 'PYTHONPATH=vendor sh -c "cp db/traffic.db* /tmp/ && DATABASE_PATH=/tmp/traffic.db exec python3 -m uvicorn backend.main:app --uds \"$SITE_SOCKET\""'
```
