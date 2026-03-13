# Tic-Tac-Toe (Local Web App)

This project provides a local Tic-Tac-Toe game using FastAPI to serve static files.

## Features

- 2-player mode (Player X vs Player O on the same machine)
- Play vs computer mode
- Automatic win/draw detection
- New game/reset support

## Run locally

1. Install dependencies:

   ```bash
   pip install -r ../requirements.txt
   ```

2. Start the server from the `src` folder:

   ```bash
   uvicorn app:app --reload
   ```

3. Open:

   - Game: http://localhost:8000/
   - API docs (minimal): http://localhost:8000/docs
