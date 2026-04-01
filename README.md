# Mini Portfolio (Flask)

## Run locally

```bash
pip install -r requirements.txt
python server.py
```

Open `http://localhost:5000`.

## Deploy

This repo includes `render.yaml` so Render can deploy it as a Python web service using:

- Build: `pip install -r requirements.txt`
- Start: `gunicorn server:app`

