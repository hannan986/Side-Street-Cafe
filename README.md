# Roma's Kitchen — Restaurant Website

Full-stack restaurant website with a **Python FastAPI** backend and **Vanilla JS** frontend.

## Project Structure

```
restaurant-demo/
├── backend/
│   ├── main.py          # FastAPI app (menu, reservations, contact, gallery)
│   └── requirements.txt
├── frontend/
│   ├── index.html       # Single-page website
│   ├── css/style.css    # All styles
│   └── js/main.js       # API calls, interactions, animations
└── start.bat            # Windows one-click launcher
```

## Quick Start

### 1. Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
API docs: http://127.0.0.1:8000/docs

### 2. Frontend
```bash
cd frontend
python -m http.server 3000
```
Open: http://localhost:3000

Or just double-click `start.bat` to launch both.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu` | Full menu (all categories) |
| GET | `/api/menu/{category}` | Starters / mains / desserts / drinks |
| GET | `/api/gallery` | Gallery image list |
| POST | `/api/reservations` | Create reservation |
| POST | `/api/contact` | Submit contact message |

## Tech Stack
- **Backend**: Python 3.10+, FastAPI, Uvicorn, Pydantic
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (no frameworks)
- **Fonts**: Playfair Display, Lato (Google Fonts)
- **Images**: Unsplash (replace with your own)
