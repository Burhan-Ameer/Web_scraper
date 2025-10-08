# Backend (Flask)

Run the backend:

```
cd backend
python migrate_db.py  # create db schema if needed
python -m flask run
```

API base: http://127.0.0.1:5000

Endpoints used by frontend:
- GET /jobs
- GET /jobs/:id
- POST /jobs
- PUT /jobs/:id
- DELETE /jobs/:id
- POST /scrape-actuary (body {"q":"..."})
