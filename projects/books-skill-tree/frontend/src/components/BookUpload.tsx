import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { api } from '../services/api';
import './BookUpload.css';

interface BookUploadProps {
  onBookAdded: () => void;
}

export const BookUpload: React.FC<BookUploadProps> = ({ onBookAdded }) => {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    setUploading(true);
    setMessage(null);

    try {
      const result = await api.books.upload(file);
      setMessage({
        type: 'success',
        text: `Successfully added: "${result.book.title}" by ${result.book.author}`
      });
      onBookAdded();
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.response?.data?.error || 'Failed to upload book'
      });
    } finally {
      setUploading(false);
    }
  }, [onBookAdded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    multiple: false,
    disabled: uploading
  });

  return (
    <div className="book-upload">
      <h2>Upload Book Screenshot</h2>
      <p className="description">
        Upload a screenshot of a book cover, title page, or table of contents.
        AI will automatically extract the title and author.
      </p>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? 'active' : ''} ${uploading ? 'uploading' : ''}`}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <p>Processing image...</p>
        ) : isDragActive ? (
          <p>Drop the image here...</p>
        ) : (
          <>
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <p>Drag & drop a book image here, or click to select</p>
            <span className="file-types">Supports: PNG, JPG, JPEG, GIF, WebP</span>
          </>
        )}
      </div>
    </div>
  );
};
