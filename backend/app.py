from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from dotenv import load_dotenv
from supabase import create_client
from werkzeug.utils import secure_filename
from tasks import process_uploaded_file

import os
import socket
from datetime import datetime
import mimetypes

load_dotenv()


app = Flask(__name__)
CORS(app)


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_ANON_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise RuntimeError("Supabase credentials missing")

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)


def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"



@app.route("/api/upload", methods=["POST"])
def upload_file():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file provided"}), 400

        file = request.files["file"]
        uploader_name = request.form.get("uploader_name", socket.gethostname())

        if file.filename == "":
            return jsonify({"error": "No file selected"}), 400

        safe_name = secure_filename(file.filename)
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        unique_filename = f"{timestamp}_{safe_name}"
        filepath = os.path.join(UPLOAD_FOLDER, unique_filename)

        file.save(filepath)

        mime_type = mimetypes.guess_type(safe_name)[0] or "application/octet-stream"

    
        result = (
            supabase.table("shared_files")
            .insert({
                "filename": safe_name,
                "uploader_name": uploader_name,
                "uploader_ip": get_local_ip(),
                "file_path": unique_filename,
                "mime_type": mime_type,
                "status": "processing",
            })
            .execute()
        )

        file_id = result.data[0]["id"]

   
        process_uploaded_file.delay(file_id, filepath)

        return jsonify({
            "message": "File upload started",
            "file_id": file_id,
            "status": "processing"
        }), 202

    except Exception as e:
        app.logger.exception("Upload failed")
        return jsonify({"error": str(e)}), 500


@app.route("/api/files", methods=["GET"])
def list_files():
    try:
        result = (
            supabase.table("shared_files")
            .select("*")
            .order("created_at", desc=True)
            .execute()
        )
        return jsonify({"files": result.data}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/download/<file_id>", methods=["GET"])
def download_file(file_id):
    try:
        result = (
            supabase.table("shared_files")
            .select("*")
            .eq("id", file_id)
            .maybe_single()
            .execute()
        )

        if not result.data:
            return jsonify({"error": "File not found"}), 404

        file_info = result.data
        filepath = os.path.join(UPLOAD_FOLDER, file_info["file_path"])

        if not os.path.isfile(filepath):
            return jsonify({"error": "File missing on server"}), 404

        current_count = file_info.get("download_count") or 0
        supabase.table("shared_files").update(
            {"download_count": current_count + 1}
        ).eq("id", file_id).execute()

        return send_file(
            filepath,
            as_attachment=True,
            download_name=file_info["filename"],
            mimetype=file_info["mime_type"],
        )

    except Exception as e:
        app.logger.exception("Download failed")
        return jsonify({"error": "Internal server error"}), 500


@app.route("/api/delete/<file_id>", methods=["DELETE"])
def delete_file(file_id):
    try:
        result = (
            supabase.table("shared_files")
            .select("*")
            .eq("id", file_id)
            .maybe_single()
            .execute()
        )

        if not result.data:
            return jsonify({"error": "File not found"}), 404

        filepath = os.path.join(UPLOAD_FOLDER, result.data["file_path"])
        if os.path.exists(filepath):
            os.remove(filepath)

        supabase.table("shared_files").delete().eq("id", file_id).execute()

        return jsonify({"message": "File deleted"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/status", methods=["GET"])
def status():
    return jsonify({
        "status": "online",
        "hostname": socket.gethostname(),
        "ip": get_local_ip(),
    }), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
