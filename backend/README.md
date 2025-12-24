# Flask Backend for File Sharing System

## Setup Instructions

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Create a `.env` file with your Supabase credentials:
```bash
cp .env.example .env
```

Then edit `.env` and add your Supabase URL and anon key.

3. Run the Flask server:
```bash
python app.py
```

The server will start on `http://0.0.0.0:5000` and will be accessible from other computers on your network.

## API Endpoints

- `GET /api/status` - Check server status and get network info
- `GET /api/files` - List all shared files
- `POST /api/upload` - Upload a new file
- `GET /api/download/<file_id>` - Download a file
- `DELETE /api/delete/<file_id>` - Delete a file

## Network Sharing

To access from other computers on your network:
1. Start the Flask server
2. Note the IP address shown in the status
3. Access from other computers using `http://<ip-address>:5000`
