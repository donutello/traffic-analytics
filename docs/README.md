# Documentation

- [requirements.md](requirements.md): what the customer asked for
- [contract.md](contract.md): the files a road module writes
- [load-test.md](load-test.md): measured response times

## Decisions

One decision per file in [decisions/](decisions/); the title is the rule. An accepted record is not rewritten: a new one replaces it and the old one gets the status `superseded by ADR-NNNN`.

- [ADR-0001](decisions/ADR-0001-one-fastapi-app.md): one FastAPI app serves the API and the built frontend
- [ADR-0002](decisions/ADR-0002-react-single-page.md): the frontend is one React page that only talks JSON to /api
- [ADR-0003](decisions/ADR-0003-one-uv-project.md): all Python is one uv project and analysts edit only their module
- [ADR-0004](decisions/ADR-0004-modules-write-files.md): road modules hand data to the backend as committed files
- [ADR-0005](decisions/ADR-0005-turso-through-pyturso.md): the database is Turso through pyturso, queried in plain SQL
- [ADR-0006](decisions/ADR-0006-pydantic-contract.md): the data contract is Pydantic models that both sides import
- [ADR-0007](decisions/ADR-0007-backend-sends-labels.md): the backend sends display-ready Russian labels
- [ADR-0008](decisions/ADR-0008-libraries-used-directly.md): ECharts and Leaflet are used directly, without React wrappers
- [ADR-0009](decisions/ADR-0009-feature-packages-three-layers.md): each backend feature is a package of controllers, services and repositories
- [ADR-0010](decisions/ADR-0010-database-built-into-image.md): the database is built from committed results inside the image
- [ADR-0011](decisions/ADR-0011-one-redux-slice.md): the shared view lives in one Redux Toolkit slice
- [ADR-0012](decisions/ADR-0012-smallest-frontend.md): the frontend does only what the requirements ask
- [ADR-0013](decisions/ADR-0013-one-image-from-ci.md): what is deployed is one container image built by CI
