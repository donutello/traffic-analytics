# The one image that is deployed (ADR-0013): the built frontend, the backend and the database.
FROM docker.io/library/node:24-slim AS frontend
WORKDIR /src
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM docker.io/library/python:3.13-slim
WORKDIR /app
COPY --from=ghcr.io/astral-sh/uv:0.11 /uv /bin/uv
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-cache
ENV PATH=/app/.venv/bin:$PATH
COPY backend backend
COPY contract contract
COPY analysis/output analysis/output
# The database is built here, from the committed results (ADR-0010).
RUN mkdir db && DATABASE_PATH=db/traffic.db python -m backend.load
COPY --from=frontend /src/dist frontend/dist
COPY start.sh .
CMD ["sh", "start.sh"]
