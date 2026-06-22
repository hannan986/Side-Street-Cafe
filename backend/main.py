from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from datetime import date, time
from typing import Optional
import uuid

app = FastAPI(title="Roma's Kitchen API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── In-memory stores (replace with a real DB in production) ──────────────────
reservations: list[dict] = []
contacts: list[dict] = []

# ── Data ─────────────────────────────────────────────────────────────────────
MENU = {
    "starters": [
        {"id": 1, "name": "Bruschetta al Pomodoro", "description": "Toasted bread topped with fresh tomatoes, garlic, basil, and extra-virgin olive oil.", "price": 9.99, "image": "bruschetta.jpg"},
        {"id": 2, "name": "Burrata Caprese", "description": "Creamy burrata, heirloom tomatoes, fresh basil, aged balsamic glaze.", "price": 14.99, "image": "burrata.jpg"},
        {"id": 3, "name": "Calamari Fritti", "description": "Lightly battered squid rings, fried golden, served with marinara sauce.", "price": 12.99, "image": "calamari.jpg"},
    ],
    "mains": [
        {"id": 4, "name": "Osso Buco alla Milanese", "description": "Braised veal shanks with gremolata and saffron risotto.", "price": 36.99, "image": "ossobuco.jpg"},
        {"id": 5, "name": "Tagliatelle al Ragù", "description": "Hand-rolled pasta with slow-cooked Bolognese meat sauce and Parmigiano.", "price": 22.99, "image": "tagliatelle.jpg"},
        {"id": 6, "name": "Branzino al Forno", "description": "Whole roasted sea bass with lemon, capers, olives, and fresh herbs.", "price": 32.99, "image": "branzino.jpg"},
        {"id": 7, "name": "Pappardelle ai Funghi", "description": "Wide ribbon pasta with wild mushrooms, truffle oil, and Pecorino Romano.", "price": 24.99, "image": "pappardelle.jpg"},
        {"id": 8, "name": "Bistecca Fiorentina", "description": "28-day dry-aged T-bone, charcoal-grilled, rosemary butter, roasted garlic.", "price": 54.99, "image": "bistecca.jpg"},
    ],
    "desserts": [
        {"id": 9,  "name": "Tiramisù della Casa", "description": "Classic house tiramisù with mascarpone, espresso-soaked ladyfingers, cocoa.", "price": 9.99, "image": "tiramisu.jpg"},
        {"id": 10, "name": "Panna Cotta", "description": "Silky vanilla panna cotta with wild berry coulis.", "price": 8.99, "image": "pannacotta.jpg"},
        {"id": 11, "name": "Cannoli Siciliani", "description": "Crispy shells filled with sweet ricotta, pistachios, and candied orange peel.", "price": 8.99, "image": "cannoli.jpg"},
    ],
    "drinks": [
        {"id": 12, "name": "Aperol Spritz", "description": "Aperol, Prosecco, soda water, orange slice.", "price": 11.99, "image": "spritz.jpg"},
        {"id": 13, "name": "Negroni", "description": "Campari, sweet vermouth, gin, orange peel.", "price": 13.99, "image": "negroni.jpg"},
        {"id": 14, "name": "San Pellegrino", "description": "Sparkling mineral water 750 ml.", "price": 4.99, "image": "pellegrino.jpg"},
    ],
}

GALLERY = [
    {"id": 1, "src": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800", "alt": "Elegant dining room"},
    {"id": 2, "src": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800", "alt": "Chef's signature dish"},
    {"id": 3, "src": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800", "alt": "Fresh ingredients"},
    {"id": 4, "src": "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800", "alt": "Wine selection"},
    {"id": 5, "src": "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800", "alt": "Cosy bar area"},
    {"id": 6, "src": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800", "alt": "Handcrafted pasta"},
]

# ── Schemas ───────────────────────────────────────────────────────────────────
class ReservationRequest(BaseModel):
    name: str
    email: str
    phone: str
    date: str
    time: str
    guests: int
    special_requests: Optional[str] = ""

class ContactRequest(BaseModel):
    name: str
    email: str
    subject: str
    message: str

# ── Routes ────────────────────────────────────────────────────────────────────
@app.get("/")
def root():
    return {"message": "Roma's Kitchen API is running"}

@app.get("/api/menu")
def get_menu():
    return MENU

@app.get("/api/menu/{category}")
def get_category(category: str):
    if category not in MENU:
        raise HTTPException(status_code=404, detail=f"Category '{category}' not found")
    return MENU[category]

@app.get("/api/gallery")
def get_gallery():
    return GALLERY

@app.post("/api/reservations")
def create_reservation(body: ReservationRequest):
    record = body.model_dump()
    record["id"] = str(uuid.uuid4())
    record["status"] = "confirmed"
    reservations.append(record)
    return {"success": True, "message": "Reservation confirmed! We look forward to welcoming you.", "id": record["id"]}

@app.get("/api/reservations")
def list_reservations():
    return reservations

@app.post("/api/contact")
def contact(body: ContactRequest):
    record = body.model_dump()
    record["id"] = str(uuid.uuid4())
    contacts.append(record)
    return {"success": True, "message": "Thank you for reaching out. We will respond within 24 hours."}
