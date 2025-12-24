export interface SharedFile {
  id: string;
  filename: string;
  file_size: number;
  file_hash: string;
  uploader_name: string;
  uploader_ip: string;
  file_path: string;
  mime_type: string;
  created_at: string;
  download_count: number;
}

export interface ServerStatus {
  status: string;
  hostname: string;
  ip: string;
  upload_folder: string;
}
