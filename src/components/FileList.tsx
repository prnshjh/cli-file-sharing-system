import { Download, Trash2, Clock, HardDrive, User } from 'lucide-react';
import { SharedFile } from '../types';
import { formatFileSize, formatDate } from '../utils';

interface FileListProps {
  files: SharedFile[];
  onDownload: (file: SharedFile) => void;
  onDelete: (file: SharedFile) => void;
}

export function FileList({ files, onDownload, onDelete }: FileListProps) {
  if (files.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No files shared yet. Upload a file to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="text-green-400 mb-4 flex items-center gap-2">
        <span>$</span>
        <span>ls -lah</span>
      </div>

      <div className="space-y-1">
        {files.map((file) => (
          <div
            key={file.id}
            className="bg-gray-800/50 border border-gray-700 rounded p-3 hover:border-gray-600 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-green-400 font-bold">{file.filename}</span>
                  <span className="text-gray-500 text-xs">
                    ({formatFileSize(file.file_size)})
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{file.uploader_name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <HardDrive className="w-3 h-3" />
                    <span>{file.uploader_ip}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatDate(file.created_at)}</span>
                  </div>
                </div>

                <div className="mt-2 text-xs text-gray-500">
                  Downloads: {file.download_count} | Hash: {file.file_hash.substring(0, 16)}...
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => onDownload(file)}
                  className="p-2 bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
                  title="Download file"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(file)}
                  className="p-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                  title="Delete file"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
