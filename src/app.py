from fastapi.responses import RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI
from pathlib import Path

app = FastAPI(
    title="Two-Player Tic-Tac-Toe",
    description="A simple FastAPI app that serves a two-player tic-tac-toe game.",
)

current_dir = Path(__file__).parent
app.mount("/static", StaticFiles(directory=str(current_dir / "static")), name="static")


@app.get("/")
def root():
    return RedirectResponse(url="/static/index.html")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=False)
