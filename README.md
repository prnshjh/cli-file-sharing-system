# FileShare CLI - Network File Sharing System

A modern file sharing system with a Flask backend and CLI-themed React frontend, designed for easy file sharing across computers on the same local network.

## Features

- **Network File Sharing**: Share files across multiple computers on the same LAN
- **CLI-Themed Interface**: Beautiful terminal-inspired UI built with React
- **Real-time Updates**: Automatic file list refresh every 5 seconds
- **Drag & Drop Upload**: Easy file uploading with drag-and-drop support
- **File Management**: Upload, download, and delete files with ease
- **File Metadata**: Track uploader, file size, hash, download count, and timestamps
- **Supabase Integration**: Persistent file metadata storage
- **Cross-Platform**: Works on Windows, Mac, and Linux

## Architecture

- **Frontend**: React + TypeScript + Tailwind CSS + Vite
- **Backend**: Flask (Python) with file upload/download endpoints
- **Database**: Supabase for file metadata storage
- **Storage**: Local file system for file storage

## Prerequisites

- Node.js (v16 or higher)
- Python 3.8 or higher
- Supabase account (free tier works fine)

## Setup Instructions

### 1. Supabase Setup

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. The database schema has already been created (see migrations)
4. Get your project URL and anon key from Project Settings > API

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Edit `.env` and add your Supabase credentials:
```
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Start the Flask server:
```bash
python app.py
```

The server will start on `http://0.0.0.0:5000` and be accessible from other computers on your network.

### 3. Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown (typically `http://localhost:5173`)

### 4. Production Build

To create a production build:
```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Starting the System

1. **Start the Flask Backend** (on any computer on your network):
   ```bash
   cd backend
   python app.py
   ```
   Note the IP address displayed in the terminal.

2. **Start the React Frontend** (on any computer on your network):
   ```bash
   npm run dev
   ```

3. **Configure Server URL**:
   - Open the app in your browser
   - Click "Edit" next to the Server URL
   - Enter the Flask server's IP address and port (e.g., `http://192.168.1.100:5000`)
   - Click "Save"

### Sharing Files

1. **Upload a File**:
   - Drag and drop a file onto the upload area, or click "browse" to select a file
   - Enter your device name (auto-populated with hostname)
   - File will be uploaded and visible to all connected clients

2. **Download a File**:
   - Click the download button (green) next to any file in the list
   - File will be downloaded to your default downloads folder

3. **Delete a File**:
   - Click the delete button (red) next to any file
   - Confirm the deletion
   - File will be removed from all clients

### Network Access

To access the file sharing system from other computers:

1. Find your computer's IP address:
   - **Windows**: `ipconfig` in Command Prompt
   - **Mac/Linux**: `ifconfig` or `ip addr` in Terminal

2. On the Flask server computer, the app automatically binds to `0.0.0.0:5000`, making it accessible from the network

3. On other computers:
   - Open the React app in a browser
   - Update the Server URL to point to the Flask server's IP
   - Example: `http://192.168.1.100:5000`

## File Information Displayed

For each shared file, the system displays:
- Filename and size
- Uploader name and IP address
- Upload timestamp
- Number of downloads
- SHA256 hash (first 16 characters)

## Security Considerations

This is designed for **trusted local networks only**. The current implementation:
- Does not require authentication
- Allows anyone on the network to upload, download, or delete files
- Does not encrypt files in transit or at rest

For production use or untrusted networks, consider adding:
- User authentication
- HTTPS/TLS encryption
- Access control lists
- File encryption
- Rate limiting

## Project Structure

```
fileshare-cli/
├── backend/
│   ├── app.py              # Flask server
│   ├── requirements.txt    # Python dependencies
│   ├── .env.example        # Environment variables template
│   ├── uploads/            # File storage directory (created automatically)
│   └── README.md           # Backend documentation
├── src/
│   ├── components/         # React components
│   │   ├── Terminal.tsx    # Terminal container
│   │   ├── ServerConfig.tsx # Server configuration
│   │   ├── FileUpload.tsx  # File upload component
│   │   ├── FileList.tsx    # File list display
│   │   └── CommandLine.tsx # CLI-style output
│   ├── api.ts              # API client
│   ├── types.ts            # TypeScript types
│   ├── utils.ts            # Utility functions
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
└── README.md               # This file
```

## Troubleshooting

### Cannot connect to server
- Ensure the Flask backend is running
- Check that the server URL is correct
- Verify firewall settings allow connections on port 5000
- Make sure both computers are on the same network

### Files not appearing
- Check the browser console for errors
- Verify Supabase credentials are correct
- Ensure the database migration has been applied

### Upload fails
- Check file size (very large files may timeout)
- Verify the `uploads/` directory exists and is writable
- Check backend logs for error messages

## Development

### Running in Development Mode

Backend:
```bash
cd backend
python app.py
```

Frontend:
```bash
npm run dev
```

### Building for Production

```bash
npm run build
```

### Type Checking

```bash
npm run typecheck
```

## Technologies Used

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite, Lucide Icons
- **Backend**: Flask, Flask-CORS
- **Database**: Supabase (PostgreSQL)
- **Storage**: Local file system

## License

This project is provided as-is for educational and personal use.

## Support

For issues or questions, please check:
1. This README
2. The backend README in `backend/README.md`
3. Browser console for frontend errors
4. Backend terminal output for server errors
