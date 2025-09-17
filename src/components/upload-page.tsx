import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Upload, X, FileImage, Shield } from 'lucide-react';
import { DocumentFile } from '../App';

interface UploadPageProps {
  onFilesUploaded: (files: DocumentFile[]) => void;
}

export function UploadPage({ onFilesUploaded }: UploadPageProps) {
  const [selectedFiles, setSelectedFiles] = useState<DocumentFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;

    const newFiles: DocumentFile[] = [];
    
    Array.from(files).forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newFile: DocumentFile = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            name: file.name,
            file,
            preview: e.target?.result as string,
            status: 'pending'
          };
          newFiles.push(newFile);
          
          if (newFiles.length === files.length) {
            setSelectedFiles(prev => [...prev, ...newFiles]);
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const removeFile = (id: string) => {
    setSelectedFiles(prev => prev.filter(file => file.id !== id));
  };

  const handleStartVerification = () => {
    if (selectedFiles.length > 0) {
      onFilesUploaded(selectedFiles);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Document Verification
          </h1>
        </div>
        <h2 className="text-2xl mb-4">Upload Your Documents</h2>
        <p className="text-lg text-muted-foreground">
          अपने documents upload करें और AI के साथ authenticity check करें
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Area */}
        <div>
          <Card 
            className={`p-8 border-2 border-dashed transition-colors cursor-pointer ${
              isDragging 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="text-center">
              <div className="p-4 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                <Upload className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="mb-2">Upload Documents</h3>
              <p className="text-muted-foreground mb-4">
                Drag & drop files here या click करके select करें
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Multiple files select कर सकते हैं (JPG, PNG, PDF)
              </p>
              <Button variant="outline">
                Choose Files
              </Button>
            </div>
          </Card>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files)}
          />

          {/* Upload Instructions */}
          <Card className="p-6 mt-6 bg-yellow-50 border-yellow-200">
            <h4 className="mb-3 text-yellow-800">Upload Guidelines:</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• High resolution images upload करें (minimum 300 DPI)</li>
              <li>• Documents clear और readable होने चाहिए</li>
              <li>• Multiple documents एक साथ select कर सकते हैं</li>
              <li>• Supported formats: JPG, PNG, PDF</li>
            </ul>
          </Card>
        </div>

        {/* Selected Files */}
        <div>
          <h3 className="mb-4">Selected Files ({selectedFiles.length})</h3>
          
          {selectedFiles.length === 0 ? (
            <Card className="p-8 text-center text-muted-foreground">
              <FileImage className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No files selected yet</p>
              <p className="text-sm">Upload documents to see them here</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {selectedFiles.map((file) => (
                <Card key={file.id} className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                      <img 
                        src={file.preview} 
                        alt={file.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(file.file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(file.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}

              <Button 
                onClick={handleStartVerification}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                size="lg"
              >
                Start Verification ({selectedFiles.length} files)
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}