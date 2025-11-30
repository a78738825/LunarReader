# 📁 **Project Structure Overview**

Below is a description of what each directory and file does in the project.

```
.
├── backend
│   ├── app
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── dependencies/
│   │   │   └── auth.py
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── models/
│   │   │   ├── chapter.py
│   │   │   ├── __init__.py
│   │   │   ├── novel.py
│   │   │   └── user.py
│   │   ├── routers/
│   │   │   ├── auth.py
│   │   │   ├── chapter.py
│   │   │   ├── __init__.py
│   │   │   └── novels.py
│   │   ├── schemas/
│   │   │   ├── chapter.py
│   │   │   ├── __init__.py
│   │   │   ├── novel.py
│   │   │   └── user.py
│   │   └── services/
│   │       ├── epub_parser.py
│   │       └── pagination.py
│   └── requirement.txt
├── data
│   ├── covers
│   └── uploads/
│       └── epubs
├── frontend
│   ├── assets/
│   │   ├── css/
│   │   │   ├── base.css
│   │   │   ├── reader.css
│   │   │   ├── stars.css
│   │   │   └── theme.css
│   │   ├── fonts/
│   │   ├── images/
│   │   │   └── logo.png
│   │   └── js/
│   │       ├── api.js
│   │       ├── glowmode.js
│   │       ├── main.js
│   │       ├── reader.js
│   │       └── stars.js
│   ├── index.html
│   ├── lib
│   └── reader.html
├── README.md
└── scripts
    └── init_db.py
```

---

# 📘 **README Section: What Each File/Folder Does**

## **backend/**

Contains the entire FastAPI backend.

### **backend/app/main.py**

Entry point for the FastAPI application.
Initializes the app, includes routers, and starts the server.

### **backend/app/config.py**

Centralized configuration: environment variables, secrets, project settings.

### **backend/app/database.py**

Sets up the PostgreSQL database connection and session maker.

---

## **backend/app/dependencies/**

Shared FastAPI dependencies.

### **auth.py**

Functions for verifying JWT tokens, extracting the current user, etc.

---

## **backend/app/models/**

Database models (SQLAlchemy or SQLModel).

* **user.py** → User accounts, authentication data
* **novel.py** → Novel metadata (title, author, cover, description)
* **chapter.py** → Chapters belonging to novels (stored in DB)

---

## **backend/app/schemas/**

Pydantic models for request & response validation.

* **user.py** → Register/login response schemas
* **novel.py** → Novel creation/listing schemas
* **chapter.py** → Chapter/page retrieval schemas

---

## **backend/app/routers/**

API endpoints.

* **auth.py** → Login, registration, token generation
* **novels.py** → Upload EPUB, list novels, get metadata
* **chapter.py** → Get chapters, fetch pages, reading progress

---

## **backend/app/services/**

Logic that is not specific to routes (pure Python logic).

### **epub_parser.py**

Parses uploaded EPUB files:

* Extracts metadata
* Extracts chapter HTML/text
* Stores it in the DB

### **pagination.py**

Handles page-by-page splitting of chapter text.

---

## **backend/requirement.txt**

Python dependencies for the backend (FastAPI, SQLModel, ebooklib, etc.)

---

# 📁 **data/**

Stores uploaded files and extracted assets.

### **data/uploads/epubs/**

Raw uploaded EPUB files.

### **data/covers/**

Extracted novel cover images.

---

# 🎨 **frontend/**

All HTML, CSS, JS used to render the website.

### **index.html**

Homepage (novel listing, login button, theme, etc.)

### **reader.html**

The main reading interface:

* Page-by-page display
* Glow text toggle
* Starry background

---

## **frontend/assets/css/**

Your site style files:

* **base.css** → resets & reusable styles
* **theme.css** → dark lunar theme + glow mode
* **reader.css** → chapter page layout
* **stars.css** → starfield + shooting star styling

---

## **frontend/assets/js/**

All JavaScript logic:

* **api.js** → Wrapper for calling FastAPI (`fetch()` helpers)
* **main.js** → Global UI, navbar interactions
* **reader.js** → Page-by-page reader logic
* **stars.js** → Starfield & shooting star animation
* **glowmode.js** → Toggles glowing text mode

---

## **frontend/lib/**

For external JS libraries (e.g., GSAP).
(Empty for now, meant to hold downloaded libs.)

---

## **frontend/assets/images/logo.png**

Site branding/logo.

---

# 🛠 **scripts/**

### **init_db.py**

Helper script to initialize/reset the database (e.g., create tables).

---

# 📄 **README.md**

Main project documentation.
