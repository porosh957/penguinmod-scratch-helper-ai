# PenguinMod & Scratch Helper AI

A starter backend and MCP server for managing private Scratch/PenguinMod project records and SB3 archives.

## Backend

The FastAPI service exposes `GET /health`, project metadata endpoints, and a Streamable HTTP MCP endpoint at `/mcp`.

```powershell
cd mcp-backend
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python server.py
```

Open `http://127.0.0.1:8000/docs` for the HTTP API documentation. Connect an MCP client using Streamable HTTP at `http://127.0.0.1:8000/mcp`.

## Important limitations

- `record_assistant_request` queues prompts; it does not invoke an AI model.
- The starter does not yet implement user authentication or authorization. Do not expose it as a public production service until access control is added.
- Render's Blueprint requests a paid Starter web service and a 1 GB persistent disk. Confirm the plan and billing before creating the service.
- The browser extension is a separate directory/project and is not included in this backend-only repository yet.

## Render

The `mcp-backend/render.yaml` file describes the web service and persistent disk. Deploy it as a Blueprint after reviewing the limitations above.
