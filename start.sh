#!/bin/sh
# Start the server inside the container. The database is copied to a place that is surely writable.
set -e
cp db/traffic.db* /tmp/
export DATABASE_PATH=/tmp/traffic.db

# A host may hand over a socket file to listen on; otherwise listen on port 8000.
if [ -n "$SITE_SOCKET" ]; then
    exec uvicorn backend.main:app --uds "$SITE_SOCKET"
fi
exec uvicorn backend.main:app --host 0.0.0.0 --port 8000
