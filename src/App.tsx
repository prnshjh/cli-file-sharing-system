import { useState, useEffect } from 'react';
import { Terminal } from './components/Terminal';
import { ServerConfig } from './components/ServerConfig';
import { FileUpload } from './components/FileUpload';
import { FileList } from './components/FileList';
import { CommandLine } from './components/CommandLine';
import { FileShareAPI } from './api';
import { SharedFile, ServerStatus } from './types';
import { RefreshCw } from 'lucide-react';

function App() {
  const [serverUrl, setServerUrl] = useState('http://localhost:5000');
  const [api, setApi] = useState(new FileShareAPI(serverUrl));
  const [files, setFiles] = useState<SharedFile[]>([]);
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [connected, setConnected] = useState(false);
  const [message, setMessage] = useState('');
  const [uploaderName, setUploaderName] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const hostname = window.location.hostname || 'User';
    setUploaderName(hostname);
  }, []);

  useEffect(() => {
    setApi(new FileShareAPI(serverUrl));
  }, [serverUrl]);

  const checkConnection = async () => {
    try {
      const serverStatus = await api.getStatus();
      setStatus(serverStatus);
      setConnected(true);
      setMessage('');
    } catch (error) {
      setConnected(false);
      setStatus(null);
      setMessage('Failed to connect to server');
    }
  };

  const loadFiles = async () => {
    try {
      setRefreshing(true);
      const fileList = await api.listFiles();
      setFiles(fileList);
      setMessage('');
    } catch (error) {
      setMessage('Failed to load files');
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    checkConnection();
    loadFiles();
    const interval = setInterval(() => {
      loadFiles();
    }, 5000);
    return () => clearInterval(interval);
  }, [api]);

  const handleUpload = async (file: File) => {
    try {
      await api.uploadFile(file, uploaderName);
      setMessage(`File "${file.name}" uploaded successfully`);
      await loadFiles();
    } catch (error) {
      setMessage(`Failed to upload file: ${error}`);
    }
  };

  const handleDownload = async (file: SharedFile) => {
    try {
      await api.downloadFile(file.id, file.filename);
      setMessage(`Downloading "${file.filename}"...`);
      await loadFiles();
    } catch (error) {
      setMessage(`Failed to download file: ${error}`);
    }
  };

  const handleDelete = async (file: SharedFile) => {
    if (!confirm(`Delete "${file.filename}"?`)) return;

    try {
      await api.deleteFile(file.id);
      setMessage(`File "${file.filename}" deleted`);
      await loadFiles();
    } catch (error) {
      setMessage(`Failed to delete file: ${error}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <Terminal title="Network File Sharing System">
       
       

        <ServerConfig
          serverUrl={serverUrl}
          onServerUrlChange={setServerUrl}
          status={status}
          connected={connected}
        />

        <div className="mb-4 bg-gray-800/50 border border-gray-700 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-gray-400 text-sm">Your Device Name:</label>
              <input
                type="text"
                value={uploaderName}
                onChange={(e) => setUploaderName(e.target.value)}
                className="ml-2 bg-gray-900 border border-gray-600 rounded px-2 py-1 text-gray-300 focus:outline-none focus:border-green-400 text-sm"
              />
            </div>
            <button
              onClick={loadFiles}
              disabled={refreshing}
              className="flex items-center gap-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors disabled:opacity-50 text-sm"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {message && (
          <div className="mb-4">
            <CommandLine
              output={message}
              status={message.includes('Failed') || message.includes('error') ? 'error' : 'success'}
            />
          </div>
        )}

        <FileUpload onUpload={handleUpload} />

        <div className="my-4 border-t border-gray-700"></div>

        <FileList files={files} onDownload={handleDownload} onDelete={handleDelete} />

        <div className="mt-6 text-xs text-gray-600 text-center">
          Total Files: {files.length} | Network: {connected ? 'Online' : 'Offline'}
        </div>
      </Terminal>
    </div>
  );
}

export default App;
