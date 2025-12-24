import { SharedFile, ServerStatus } from './types';

export class FileShareAPI {
  private baseUrl: string;

  constructor(serverUrl: string) {
    this.baseUrl = serverUrl;
  }

  async getStatus(): Promise<ServerStatus> {
    const response = await fetch(`${this.baseUrl}/api/status`);
    if (!response.ok) throw new Error('Failed to connect to server');
    const data = await response.json();
    return data;
  }

  async listFiles(): Promise<SharedFile[]> {
    const response = await fetch(`${this.baseUrl}/api/files`);
    if (!response.ok) throw new Error('Failed to fetch files');
    const data = await response.json();
    return data.files;
  }

  async uploadFile(file: File, uploaderName: string): Promise<SharedFile> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('uploader_name', uploaderName);

    const response = await fetch(`${this.baseUrl}/api/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) throw new Error('Failed to upload file');
    const data = await response.json();
    return data.file;
  }

  async downloadFile(fileId: string, filename: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/api/download/${fileId}`);
    if (!response.ok) throw new Error('Failed to download file');

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }

  async deleteFile(fileId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/api/delete/${fileId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete file');
  }
}
