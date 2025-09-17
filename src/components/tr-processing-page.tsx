import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { ArrowLeft, FileImage, Scan, Database, Brain, CheckCircle, XCircle, Loader2, AlertCircle } from 'lucide-react';

interface TRProcessingPageProps {
  file: File;
  filePreview: string;
  onBack: () => void;
  onProcessingComplete: (result: TRVerificationResult) => void;
}

export interface TRVerificationResult {
  isAuthentic: boolean;
  extractedData: {
    studentName: string;
    rollNumber: string;
    fatherName: string;
    cgpa: string;
  };
  databaseMatch: {
    studentName: boolean;
    rollNumber: boolean;
    fatherName: boolean;
    cgpa: boolean;
  };
  confidence: number;
  processingTime: number;
}

interface ProcessingStep {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  duration: number;
}

const processingSteps: ProcessingStep[] = [
  {
    id: 'ocr-extraction',
    name: 'OCR Text Extraction',
    description: 'Extracting text data from TR document using AI',
    icon: Scan,
    duration: 3000
  },
  {
    id: 'data-parsing',
    name: 'Data Parsing',
    description: 'Identifying student information fields',
    icon: Brain,
    duration: 2000
  },
  {
    id: 'database-query',
    name: 'Database Lookup',
    description: 'Searching for matching records in database',
    icon: Database,
    duration: 2500
  },
  {
    id: 'verification',
    name: 'Final Verification',
    description: 'Comparing extracted data with database records',
    icon: CheckCircle,
    duration: 1500
  }
];

// Mock database for TR verification
const mockTRDatabase = [
  {
    studentName: 'राहुल शर्मा',
    rollNumber: '2021001',
    fatherName: 'श्री राम शर्मा',
    cgpa: '8.5'
  },
  {
    studentName: 'प्रिया वर्मा',
    rollNumber: '2021002', 
    fatherName: 'श्री सुरेश वर्मा',
    cgpa: '9.2'
  },
  {
    studentName: 'अमित कुमार',
    rollNumber: '2021003',
    fatherName: 'श्री विजय कुमार',
    cgpa: '7.8'
  }
];

export function TRProcessingPage({ file, filePreview, onBack, onProcessingComplete }: TRProcessingPageProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const processDocument = async () => {
      const startTime = Date.now();

      for (let stepIndex = 0; stepIndex < processingSteps.length; stepIndex++) {
        setCurrentStep(stepIndex);
        
        // Update progress
        const stepProgress = ((stepIndex + 1) / processingSteps.length) * 100;
        
        // Animate progress for current step
        for (let i = 0; i <= 10; i++) {
          const currentProgress = ((stepIndex + (i / 10)) / processingSteps.length) * 100;
          setProgress(currentProgress);
          await new Promise(resolve => setTimeout(resolve, processingSteps[stepIndex].duration / 10));
        }

        // Simulate data extraction on first step
        if (stepIndex === 0) {
          // Mock OCR extraction - randomly select from database or create fake data
          const shouldBeAuthentic = Math.random() > 0.3; // 70% chance of authentic
          
          if (shouldBeAuthentic) {
            // Pick a random record from database
            const randomRecord = mockTRDatabase[Math.floor(Math.random() * mockTRDatabase.length)];
            setExtractedData(randomRecord);
          } else {
            // Create fake data that won't match
            setExtractedData({
              studentName: 'जॉन डो',
              rollNumber: '2021999',
              fatherName: 'श्री अज्ञात व्यक्ति',
              cgpa: '6.5'
            });
          }
        }
      }

      // Complete processing
      setProgress(100);
      setIsProcessing(false);

      // Generate verification result
      setTimeout(() => {
        const endTime = Date.now();
        const processingTime = (endTime - startTime) / 1000;

        if (extractedData) {
          const databaseMatch = mockTRDatabase.find(record => 
            record.rollNumber === extractedData.rollNumber
          );

          const result: TRVerificationResult = {
            isAuthentic: !!databaseMatch,
            extractedData,
            databaseMatch: {
              studentName: databaseMatch?.studentName === extractedData.studentName || false,
              rollNumber: databaseMatch?.rollNumber === extractedData.rollNumber || false,
              fatherName: databaseMatch?.fatherName === extractedData.fatherName || false,
              cgpa: databaseMatch?.cgpa === extractedData.cgpa || false
            },
            confidence: databaseMatch ? 95 : 85,
            processingTime
          };

          onProcessingComplete(result);
        }
      }, 1000);
    };

    processDocument();
  }, [file, onProcessingComplete, extractedData]);

  const getCurrentStep = () => processingSteps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={onBack} disabled={isProcessing}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl">Processing TR Document</h1>
              <p className="text-muted-foreground">AI verification in progress...</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Progress Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl mb-4">Document Verification in Progress</h2>
          <p className="text-muted-foreground mb-6">
            AI analyzing your TR document and matching with database records
          </p>
          
          <Card className="p-6 max-w-2xl mx-auto bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                <img 
                  src={filePreview} 
                  alt={file.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <p className="truncate">{file.name}</p>
                <p className="text-sm text-muted-foreground">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            
            <Progress value={progress} className="h-3 mb-2" />
            <p className="text-sm text-muted-foreground">
              {Math.round(progress)}% Complete
            </p>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Current Processing Step */}
          <div>
            <h3 className="mb-6">Current Process</h3>
            
            {isProcessing && (
              <Card className="p-6 border-2 border-purple-200 bg-purple-50 mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-600 rounded-full">
                    {React.createElement(getCurrentStep().icon, { className: "h-6 w-6 text-white" })}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-purple-900">{getCurrentStep().name}</h4>
                    <p className="text-purple-700">{getCurrentStep().description}</p>
                  </div>
                  <Loader2 className="h-6 w-6 animate-spin text-purple-600" />
                </div>
              </Card>
            )}

            {/* Processing Steps */}
            <div className="space-y-4">
              {processingSteps.map((step, index) => {
                const isCompleted = index < currentStep || !isProcessing;
                const isCurrent = index === currentStep && isProcessing;
                
                return (
                  <div 
                    key={step.id}
                    className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                      isCompleted 
                        ? 'bg-green-50 border-green-200' 
                        : isCurrent 
                          ? 'bg-purple-50 border-purple-200' 
                          : 'bg-gray-50 border-gray-200'
                    } border`}
                  >
                    <div className={`p-2 rounded-full ${
                      isCompleted 
                        ? 'bg-green-600' 
                        : isCurrent 
                          ? 'bg-purple-600' 
                          : 'bg-gray-400'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="h-4 w-4 text-white" />
                      ) : isCurrent ? (
                        <Loader2 className="h-4 w-4 text-white animate-spin" />
                      ) : (
                        React.createElement(step.icon, { className: "h-4 w-4 text-white" })
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`${isCompleted ? 'text-green-900' : isCurrent ? 'text-purple-900' : 'text-gray-600'}`}>
                        {step.name}
                      </p>
                      <p className={`text-sm ${isCompleted ? 'text-green-700' : isCurrent ? 'text-purple-700' : 'text-gray-500'}`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Extracted Data Preview */}
          <div>
            <h3 className="mb-6">Extracted Data</h3>
            
            {extractedData ? (
              <Card className="p-6 bg-blue-50 border-blue-200 mb-6">
                <h4 className="text-blue-900 mb-4">OCR Extraction Results</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-white rounded border">
                    <span className="text-sm text-muted-foreground">Student Name:</span>
                    <span className="text-blue-900">{extractedData.studentName}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded border">
                    <span className="text-sm text-muted-foreground">Roll Number:</span>
                    <span className="text-blue-900">{extractedData.rollNumber}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded border">
                    <span className="text-sm text-muted-foreground">Father's Name:</span>
                    <span className="text-blue-900">{extractedData.fatherName}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded border">
                    <span className="text-sm text-muted-foreground">CGPA:</span>
                    <span className="text-blue-900">{extractedData.cgpa}</span>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="p-8 text-center text-muted-foreground border-dashed border-2">
                <Scan className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Extracting data from document...</p>
                <p className="text-sm">OCR processing in progress</p>
              </Card>
            )}

            {/* Database Info */}
            <Card className="p-6 bg-green-50 border-green-200">
              <h4 className="text-green-900 mb-3">Database Search</h4>
              <p className="text-green-700 text-sm mb-4">
                Searching through {mockTRDatabase.length} verified TR records in our database
              </p>
              
              <div className="space-y-2">
                {mockTRDatabase.map((record, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs p-2 bg-white rounded border">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span className="text-green-800">
                      {record.studentName} - {record.rollNumber}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Processing Info */}
            <Card className="p-6 mt-4 bg-yellow-50 border-yellow-200">
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <h4 className="text-yellow-900">Processing Details</h4>
              </div>
              <div className="text-sm text-yellow-800 space-y-1">
                <p>• Using advanced OCR technology for text extraction</p>
                <p>• Comparing extracted data with verified database records</p>
                <p>• Checking for exact matches in all fields</p>
                <p>• डेटा की सटीकता के लिए पूर्ण मिलान की जांच</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}