import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { ArrowLeft, FileImage, CheckCircle, AlertCircle, Loader2, Shield, Scan, Search, Brain } from 'lucide-react';
import { DocumentFile } from '../App';

interface VerificationPageProps {
  documents: DocumentFile[];
  onVerificationComplete: (results: DocumentFile[]) => void;
  onBack: () => void;
}

interface VerificationStep {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  duration: number;
}

const verificationSteps: VerificationStep[] = [
  {
    id: 'scanning',
    name: 'Document Scanning',
    description: 'AI scanning document structure and layout',
    icon: Scan,
    duration: 2000
  },
  {
    id: 'analysis',
    name: 'Content Analysis',
    description: 'Analyzing text, fonts, and security features',
    icon: Search,
    duration: 3000
  },
  {
    id: 'ai-processing',
    name: 'AI Processing',
    description: 'Deep learning verification algorithms',
    icon: Brain,
    duration: 2500
  },
  {
    id: 'final-check',
    name: 'Final Validation',
    description: 'Cross-referencing with authenticity patterns',
    icon: Shield,
    duration: 1500
  }
];

export function VerificationPage({ documents, onVerificationComplete, onBack }: VerificationPageProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [processedDocuments, setProcessedDocuments] = useState<DocumentFile[]>(
    documents.map(doc => ({ ...doc, status: 'processing' as const }))
  );
  const [currentDocIndex, setCurrentDocIndex] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    const processDocuments = async () => {
      for (let docIndex = 0; docIndex < documents.length; docIndex++) {
        setCurrentDocIndex(docIndex);
        
        for (let stepIndex = 0; stepIndex < verificationSteps.length; stepIndex++) {
          setCurrentStep(stepIndex);
          
          // Simulate processing time
          await new Promise(resolve => 
            setTimeout(resolve, verificationSteps[stepIndex].duration)
          );
          
          // Update progress
          const totalSteps = documents.length * verificationSteps.length;
          const completedSteps = docIndex * verificationSteps.length + stepIndex + 1;
          setOverallProgress((completedSteps / totalSteps) * 100);
        }

        // Generate mock verification result
        const mockResult = generateMockResult(documents[docIndex]);
        
        setProcessedDocuments(prev => 
          prev.map((doc, index) => 
            index === docIndex 
              ? { ...doc, status: 'completed' as const, result: mockResult }
              : doc
          )
        );
      }

      // Complete verification
      setTimeout(() => {
        const finalResults = processedDocuments.map((doc, index) => 
          index < documents.length 
            ? { ...doc, status: 'completed' as const, result: doc.result || generateMockResult(doc) }
            : doc
        );
        onVerificationComplete(finalResults);
      }, 1000);
    };

    processDocuments();
  }, [documents, onVerificationComplete, processedDocuments]);

  const generateMockResult = (doc: DocumentFile) => {
    // Mock AI verification results
    const authenticity = Math.floor(Math.random() * 40) + 60; // 60-100%
    const confidence = Math.floor(Math.random() * 20) + 80; // 80-100%
    
    const possibleIssues = [
      'Font inconsistency detected',
      'Minor quality degradation',
      'Scanning artifacts present',
      'Edge smoothing detected',
      'Color profile mismatch'
    ];

    const documentTypes = ['Aadhaar Card', 'PAN Card', 'Passport', 'Driving License', 'Voter ID'];
    
    return {
      authenticity,
      confidence,
      issues: authenticity < 80 ? possibleIssues.slice(0, Math.floor(Math.random() * 3) + 1) : [],
      documentType: documentTypes[Math.floor(Math.random() * documentTypes.length)]
    };
  };

  const getCurrentDocument = () => processedDocuments[currentDocIndex];
  const getCurrentStep = () => verificationSteps[currentStep];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" onClick={onBack} className="shrink-0">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl">Document Verification in Progress</h1>
          <p className="text-muted-foreground">
            AI analyzing {documents.length} documents for authenticity
          </p>
        </div>
      </div>

      {/* Overall Progress */}
      <Card className="p-6 mb-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3>Overall Progress</h3>
            <p className="text-muted-foreground">
              Processing document {currentDocIndex + 1} of {documents.length}
            </p>
          </div>
        </div>
        <Progress value={overallProgress} className="h-3" />
        <p className="text-right text-sm text-muted-foreground mt-2">
          {Math.round(overallProgress)}% Complete
        </p>
      </Card>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Current Processing */}
        <div>
          <h3 className="mb-4">Current Document</h3>
          
          {getCurrentDocument() && (
            <Card className="p-6 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                  <img 
                    src={getCurrentDocument().preview} 
                    alt={getCurrentDocument().name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="truncate">{getCurrentDocument().name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                    <span className="text-sm text-blue-600">Processing...</span>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Current Step */}
          <Card className="p-6 border-2 border-blue-200 bg-blue-50">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-600 rounded-full">
                {React.createElement(getCurrentStep().icon, { className: "h-6 w-6 text-white" })}
              </div>
              <div className="flex-1">
                <h4 className="text-blue-900">{getCurrentStep().name}</h4>
                <p className="text-blue-700">{getCurrentStep().description}</p>
              </div>
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
          </Card>

          {/* Verification Steps */}
          <div className="mt-6 space-y-4">
            <h4>Verification Process</h4>
            {verificationSteps.map((step, index) => {
              const isCompleted = index < currentStep || currentDocIndex > 0;
              const isCurrent = index === currentStep && currentDocIndex < documents.length;
              
              return (
                <div 
                  key={step.id}
                  className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                    isCompleted 
                      ? 'bg-green-50 border-green-200' 
                      : isCurrent 
                        ? 'bg-blue-50 border-blue-200' 
                        : 'bg-gray-50 border-gray-200'
                  } border`}
                >
                  <div className={`p-2 rounded-full ${
                    isCompleted 
                      ? 'bg-green-600' 
                      : isCurrent 
                        ? 'bg-blue-600' 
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
                    <p className={`${isCompleted ? 'text-green-900' : isCurrent ? 'text-blue-900' : 'text-gray-600'}`}>
                      {step.name}
                    </p>
                    <p className={`text-sm ${isCompleted ? 'text-green-700' : isCurrent ? 'text-blue-700' : 'text-gray-500'}`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Documents Queue */}
        <div>
          <h3 className="mb-4">Documents Queue</h3>
          
          <div className="space-y-4">
            {processedDocuments.map((doc, index) => (
              <Card 
                key={doc.id} 
                className={`p-4 transition-colors ${
                  index === currentDocIndex 
                    ? 'border-blue-300 bg-blue-50' 
                    : doc.status === 'completed' 
                      ? 'border-green-300 bg-green-50' 
                      : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <img 
                      src={doc.preview} 
                      alt={doc.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{doc.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {doc.status === 'completed' ? (
                        <>
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-green-600">Verified</span>
                          {doc.result && (
                            <span className="text-sm text-green-700 ml-2">
                              {doc.result.authenticity}% Authentic
                            </span>
                          )}
                        </>
                      ) : doc.status === 'processing' && index === currentDocIndex ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                          <span className="text-sm text-blue-600">Processing</span>
                        </>
                      ) : (
                        <>
                          <FileImage className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-500">Waiting</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Processing Info */}
          <Card className="p-6 mt-6 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <h4 className="mb-3 text-purple-900">AI Verification Features</h4>
            <ul className="text-sm text-purple-700 space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Advanced OCR text recognition
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Security watermark detection
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Font and typography analysis
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Image tampering detection
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Document structure validation
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}