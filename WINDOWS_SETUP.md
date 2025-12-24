# Quick Start Guide for Windows

## Prerequisites

1. **Install Python** (if not already installed):
   - Download from [python.org](https://www.python.org/downloads/)
   - During installation, check "Add Python to PATH"

2. **Install Node.js** (if not already installed):
   - Download from [nodejs.org](https://nodejs.org/)
   - Use the LTS version

## First Time Setup

### 1. Setup Backend

1. Open Command Prompt or PowerShell in the project directory

2. Install Python dependencies:
   ```cmd
   cd backend
   pip install -r requirements.txt
   ```

3. Create `.env` file:
   - Copy `backend\.env.example` to `backend\.env`
   - Edit `.env` with Notepad and add your Supabase credentials:
     ```
     SUPABASE_URL=your_supabase_url
     SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

### 2. Setup Frontend

1. Open a new Command Prompt in the project directory

2. Install Node.js dependencies:
   ```cmd
   npm install
   ```

## Running the Application

### Option 1: Using Start Scripts (Easiest)

1. **Start Backend**: Double-click `start-backend.bat` or run in PowerShell:
   ```powershell
   .\start-backend.ps1
   ```

2. **Start Frontend**: Open Command Prompt and run:
   ```cmd
   npm run dev
   ```

### Option 2: Manual Start

1. **Start Backend**:
   ```cmd
   cd backend
   python app.py
   ```
   Keep this window open. Note the IP address displayed.

2. **Start Frontend** (in a new Command Prompt):
   ```cmd
   npm run dev
   ```
   Open the URL shown (usually http://localhost:5173)

## Sharing Files Across Network

### On the Server Computer (Flask Backend):

1. Run `start-backend.bat`
2. Note the IP address shown (e.g., 192.168.1.100)
3. Make sure Windows Firewall allows Python/Flask on port 5000

### On Client Computers:

1. Run the frontend (`npm run dev`)
2. In the browser, click "Edit" next to Server URL
3. Enter: `http://[SERVER_IP]:5000` (replace [SERVER_IP] with the actual IP)
4. Click "Save"

## Firewall Configuration

If you can't connect from other computers:

1. Open Windows Defender Firewall
2. Click "Advanced settings"
3. Click "Inbound Rules" → "New Rule"
4. Select "Port" → Next
5. Select "TCP", enter "5000" → Next
6. Select "Allow the connection" → Next
7. Check all profiles → Next
8. Name it "FileShare Flask" → Finish

## Finding Your IP Address

Run in Command Prompt:
```cmd
ipconfig
```

Look for "IPv4 Address" under your active network adapter (usually starts with 192.168.x.x or 10.x.x.x)

## Troubleshooting

### "python is not recognized"
- Reinstall Python and check "Add Python to PATH"
- Or use: `py app.py` instead of `python app.py`

### "npm is not recognized"
- Reinstall Node.js
- Restart Command Prompt after installation

### Cannot connect from other computers
- Check Windows Firewall settings
- Verify both computers are on same network
- Try temporarily disabling Windows Firewall to test

### Port 5000 already in use
- Close any programs using port 5000
- Or change the port in `backend/app.py` (last line)

## Running on Startup (Optional)

To auto-start the backend when Windows starts:

1. Press Win+R, type `shell:startup`, press Enter
2. Create a shortcut to `start-backend.bat` in this folder
3. The backend will now start automatically on boot

## Support

See the main README.md for detailed documentation and troubleshooting.
