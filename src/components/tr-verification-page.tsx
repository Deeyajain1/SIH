import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, Upload, X, FileImage, GraduationCap, Scan, Database, CheckCircle } from 'lucide-react';

interface TRVerificationPageProps {
  onBack: () => void;
  onStartVerification: (file: File) => void;
}

export function TRVerificationPage({ onBack, onStartVerification }: TRVerificationPageProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const file = files[0];
    if (file.type.startsWith('image/')) {
      setSelectedFile(file);
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select an image file (JPG, PNG)');
    }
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

  const removeFile = () => {
    setSelectedFile(null);
    setPreview(null);
  };

  const handleStartVerification = () => {
    if (selectedFile) {
      onStartVerification(selectedFile);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl">TR Verification</h1>
              <p className="text-muted-foreground">College Transcript/Transfer Certificate</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-4xl">TR Document Verification</h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Upload your College TR document for AI-powered verification with database matching
            <br />
            <span className="text-purple-600">अपना कॉलेज TR अपलोड करें और डेटाबेस से मिलान करें</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Upload Section */}
          <div>
            <h3 className="mb-6">Upload TR Document</h3>
            
            {!selectedFile ? (
              <Card 
                className={`p-8 border-2 border-dashed transition-colors cursor-pointer ${
                  isDragging 
                    ? 'border-purple-500 bg-purple-50' 
                    : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50/50'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="text-center">
                  <div className="p-4 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                    <Upload className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="mb-2">Upload TR Document</h4>
                  <p className="text-muted-foreground mb-4">
                    Drag & drop your TR image here या click करके select करें
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Supported formats: JPG, PNG (Max 10MB)
                  </p>
                  <Button variant="outline">
                    Choose File
                  </Button>
                </div>
              </Card>
            ) : (
              <Card className="p-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <img 
                      src={preview!} 
                      alt={selectedFile.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{selectedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={removeFile}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <img 
                    src={preview!} 
                    alt={selectedFile.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                <Button 
                  onClick={handleStartVerification}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                  size="lg"
                >
                  Start TR Verification
                </Button>
              </Card>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files)}
            />

            {/* Upload Guidelines */}
            <Card className="p-6 mt-6 bg-blue-50 border-blue-200">
              <h4 className="mb-3 text-blue-800">Upload Guidelines:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Clear, high-resolution image of your TR document</li>
                <li>• All text should be clearly readable</li>
                <li>• Document should be properly aligned</li>
                <li>• Avoid shadows or glare on the document</li>
                <li>• फ़ाइल स्पष्ट और readable होनी चाहिए</li>
              </ul>
            </Card>
          </div>

          {/* Verification Process Info */}
          <div>
            <h3 className="mb-6">Verification Process</h3>
            
            <div className="space-y-4">
              <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-600 rounded-full">
                    <Scan className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-purple-900">OCR Text Extraction</h4>
                    <p className="text-purple-700 text-sm">
                      AI will extract student data from your TR document
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-600 rounded-full">
                    <Database className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-blue-900">Database Matching</h4>
                    <p className="text-blue-700 text-sm">
                      Compare extracted data with our verified records
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-600 rounded-full">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-green-900">Verification Result</h4>
                    <p className="text-green-700 text-sm">
                      Get instant authentic/fake status with details
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Sample Data Info */}
            <Card className="p-6 mt-6 bg-yellow-50 border-yellow-200">
              <h4 className="text-yellow-900 mb-3">Sample TR Data in Database:</h4>
              <div className="text-sm text-yellow-800 space-y-1">
                <p>• Student Name: राहुल शर्मा (Rahul Sharma)</p>
                <p>• Roll Number: 2021001</p>
                <p>• Father's Name: श्री राम शर्मा (Shri Ram Sharma)</p>
                <p>• CGPA: 8.5</p>
                <p className="text-xs mt-2 text-yellow-700">
                  * These are sample records for demonstration
                </p>
              </div>
            </Card>

            {/* Data Fields */}
            <Card className="p-6 mt-4 bg-green-50 border-green-200">
              <h4 className="text-green-900 mb-3">Data Fields Verified:</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-green-800">Student Name</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-green-800">Roll Number</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-green-800">Father's Name</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-green-800">CGPA</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}