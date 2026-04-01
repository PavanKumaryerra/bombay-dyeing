# Maanasa Bombay Dyeing

Showroom Management System for Maanasa Bombay Dyeing textile retail.

## Setup

1. Create and activate virtual environment:
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # Linux/Mac
   source venv/bin/activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Copy `.env.example` to `.env` and update values.

4. Create PostgreSQL database:
   ```sql
   CREATE DATABASE bombay_dyeing;
   ```

5. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```

6. Open docs at http://localhost:8000/docs
