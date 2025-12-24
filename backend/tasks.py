import os
import hashlib
from celery_app import celery
from dotenv import load_dotenv
from supabase import create_client

load_dotenv()

supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_ANON_KEY"),
)

@celery.task(bind=True, autoretry_for=(Exception,), retry_backoff=5, retry_kwargs={"max_retries": 3})
def process_uploaded_file(self, file_id, filepath):
    sha256 = hashlib.sha256()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(4096), b""):
            sha256.update(chunk)

    supabase.table("shared_files").update(
        {
            "file_hash": sha256.hexdigest(),
            "file_size": os.path.getsize(filepath),
            "status": "ready",
        }
    ).eq("id", file_id).execute()
