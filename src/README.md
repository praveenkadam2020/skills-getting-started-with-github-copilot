# Two-Player Tick Tock (Tic-Tac-Toe)

A simple FastAPI application that serves a two-player tic-tac-toe game in the browser.

## Features

- Play tic-tac-toe with two local players (X and O)
- Alternate turns and block invalid moves
- Detect winners and draws
- Keep score for X wins, O wins, and draws
- Start a new round or reset all scores

## Getting Started

1. Install the dependencies:

   ```
   pip install fastapi uvicorn
   ```

2. Run the application:

   ```
   python app.py
   ```

3. Open your browser and go to:
   - Game UI: http://localhost:8000
   - API docs: http://localhost:8000/docs

## API Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET    | `/`      | Redirect to the tic-tac-toe game UI |
