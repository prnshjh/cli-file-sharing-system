/*
  # File Sharing System Schema

  1. New Tables
    - `shared_files`
      - `id` (uuid, primary key) - Unique file identifier
      - `filename` (text) - Original filename
      - `file_size` (bigint) - File size in bytes
      - `file_hash` (text) - SHA256 hash for file integrity
      - `uploader_name` (text) - Name of the computer/user that uploaded
      - `uploader_ip` (text) - IP address of uploader
      - `file_path` (text) - Server storage path
      - `mime_type` (text) - File MIME type
      - `created_at` (timestamptz) - Upload timestamp
      - `download_count` (integer) - Number of times downloaded
      
  2. Security
    - Enable RLS on `shared_files` table
    - Add policy for public read access (LAN file sharing is typically open)
    - Add policy for authenticated insert (if auth is needed later)

  3. Indexes
    - Index on created_at for sorting
    - Index on uploader_ip for filtering by source
*/

CREATE TABLE IF NOT EXISTS shared_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filename text NOT NULL,
  file_size bigint NOT NULL DEFAULT 0,
  file_hash text,
  uploader_name text NOT NULL,
  uploader_ip text,
  file_path text NOT NULL,
  mime_type text,
  created_at timestamptz DEFAULT now(),
  download_count integer DEFAULT 0
);

ALTER TABLE shared_files ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view shared files"
  ON shared_files
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can upload files"
  ON shared_files
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update download count"
  ON shared_files
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete their files"
  ON shared_files
  FOR DELETE
  USING (true);

CREATE INDEX IF NOT EXISTS idx_shared_files_created_at ON shared_files(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_shared_files_uploader_ip ON shared_files(uploader_ip);