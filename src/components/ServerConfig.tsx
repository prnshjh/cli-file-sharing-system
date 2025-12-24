import { useState } from 'react';
import { Server, Wifi, WifiOff } from 'lucide-react';
import { ServerStatus } from '../types';

interface ServerConfigProps {
  serverUrl: string;
  onServerUrlChange: (url: string) => void;
  status: ServerStatus | null;
  connected: boolean;
}

export function ServerConfig({ serverUrl, onServerUrlChange, status, connected }: ServerConfigProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempUrl, setTempUrl] = useState(serverUrl);

  const handleSave = () => {
    onServerUrlChange(tempUrl);
    setIsEditing(false);
  };

  return (
    <div className="mb-6 bg-gray-800/50 border border-gray-700 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Server className="w-5 h-5 text-blue-400" />
          <span className="text-blue-400 font-bold">Server Configuration</span>
        </div>
        <div className="flex items-center gap-2">
          {connected ? (
            <div className="flex items-center gap-1 text-green-400 text-sm">
              <Wifi className="w-4 h-4" />
              <span>Connected</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-red-400 text-sm">
              <WifiOff className="w-4 h-4" />
              <span>Disconnected</span>
            </div>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-2">
          <input
            type="text"
            value={tempUrl}
            onChange={(e) => setTempUrl(e.target.value)}
            className="w-full bg-gray-900 border border-gray-600 rounded px-3 py-2 text-gray-300 focus:outline-none focus:border-green-400"
            placeholder="http://localhost:5000"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
            >
              Save
            </button>
            <button
              onClick={() => {
                setTempUrl(serverUrl);
                setIsEditing(false);
              }}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">Server URL:</span>
            <button
              onClick={() => setIsEditing(true)}
              className="text-green-400 hover:text-green-300 text-sm underline"
            >
              Edit
            </button>
          </div>
          <div className="text-gray-300 bg-gray-900 rounded px-3 py-2 font-mono text-sm">
            {serverUrl}
          </div>

          {status && connected && (
            <div className="mt-3 text-xs text-gray-400 space-y-1">
              <div>Hostname: {status.hostname}</div>
              <div>IP Address: {status.ip}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
