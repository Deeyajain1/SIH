import React, { useState } from 'react';
import { LoginPage } from './components/auth/login-page';
import { SignupPage } from './components/auth/signup-page';
import { DocumentSelectionPage } from './components/document-selection-page';
import { MarksheetOptionsPage } from './components/marksheet-options-page';
import { TRVerificationPage } from './components/tr-verification-page';
import { TRProcessingPage, TRVerificationResult } from './components/tr-processing-page';
import { TRResultsPage } from './components/tr-results-page';
import { UploadPage } from './components/upload-page';
import { VerificationPage } from './components/verification-page';
import { ResultsPage } from './components/results-page';

export interface DocumentFile {
  id: string;
  name: string;
  file: File;
  preview: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  result?: {
    authenticity: number;
    confidence: number;
    issues: string[];
    documentType: string;
  };
}

type AppState = 
  | 'login' 
  | 'signup' 
  | 'document-selection' 
  | 'marksheet-options' 
  | 'tr-verification' 
  | 'tr-processing' 
  | 'tr-results'
  | 'certificate-upload' 
  | 'certificate-verification' 
  | 'certificate-results'
  | 'coming-soon';

interface User {
  email: string;
  name?: string;
}

export default function App() {
  const [currentState, setCurrentState] = useState<AppState>('login');
  const [user, setUser] = useState<User | null>(null);
  const [documents, setDocuments] = useState<DocumentFile[]>([]);
  const [selectedTRFile, setSelectedTRFile] = useState<{ file: File; preview: string } | null>(null);
  const [trResult, setTRResult] = useState<TRVerificationResult | null>(null);

  // Authentication handlers
  const handleLogin = (email: string) => {
    setUser({ email });
    setCurrentState('document-selection');
  };

  const handleSignup = (email: string, name: string) => {
    setUser({ email, name });
    setCurrentState('document-selection');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentState('login');
    setDocuments([]);
    setSelectedTRFile(null);
    setTRResult(null);
  };

  // Navigation handlers
  const handleSelectCertificate = () => {
    setCurrentState('certificate-upload');
  };

  const handleSelectMarksheet = () => {
    setCurrentState('marksheet-options');
  };

  const handleSelectTR = () => {
    setCurrentState('tr-verification');
  };

  const handleSelectOtherMarksheet = (type: string) => {
    setCurrentState('coming-soon');
  };

  // TR Verification flow
  const handleTRFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedTRFile({
        file,
        preview: e.target?.result as string
      });
      setCurrentState('tr-processing');
    };
    reader.readAsDataURL(file);
  };

  const handleTRProcessingComplete = (result: TRVerificationResult) => {
    setTRResult(result);
    setCurrentState('tr-results');
  };

  // Certificate verification flow
  const handleCertificateFilesUploaded = (files: DocumentFile[]) => {
    setDocuments(files);
    setCurrentState('certificate-verification');
  };

  const handleCertificateVerificationComplete = (results: DocumentFile[]) => {
    setDocuments(results);
    setCurrentState('certificate-results');
  };

  // Reset handlers
  const handleStartNew = () => {
    setCurrentState('document-selection');
    setDocuments([]);
    setSelectedTRFile(null);
    setTRResult(null);
  };

  const handleBackToDocumentSelection = () => {
    setCurrentState('document-selection');
  };

  const handleBackToMarksheetOptions = () => {
    setCurrentState('marksheet-options');
  };

  const handleBackToTRVerification = () => {
    setCurrentState('tr-verification');
  };

  const handleUploadAnotherTR = () => {
    setSelectedTRFile(null);
    setTRResult(null);
    setCurrentState('tr-verification');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {currentState === 'login' && (
        <LoginPage 
          onLogin={handleLogin}
          onSwitchToSignup={() => setCurrentState('signup')}
        />
      )}

      {currentState === 'signup' && (
        <SignupPage 
          onSignup={handleSignup}
          onSwitchToLogin={() => setCurrentState('login')}
        />
      )}

      {currentState === 'document-selection' && user && (
        <DocumentSelectionPage 
          userEmail={user.email}
          onSelectCertificate={handleSelectCertificate}
          onSelectMarksheet={handleSelectMarksheet}
          onLogout={handleLogout}
        />
      )}

      {currentState === 'marksheet-options' && (
        <MarksheetOptionsPage 
          onBack={handleBackToDocumentSelection}
          onSelectTR={handleSelectTR}
          onSelectOther={handleSelectOtherMarksheet}
        />
      )}

      {currentState === 'tr-verification' && (
        <TRVerificationPage 
          onBack={handleBackToMarksheetOptions}
          onStartVerification={handleTRFileUpload}
        />
      )}

      {currentState === 'tr-processing' && selectedTRFile && (
        <TRProcessingPage 
          file={selectedTRFile.file}
          filePreview={selectedTRFile.preview}
          onBack={handleBackToTRVerification}
          onProcessingComplete={handleTRProcessingComplete}
        />
      )}

      {currentState === 'tr-results' && selectedTRFile && trResult && (
        <TRResultsPage 
          result={trResult}
          file={selectedTRFile.file}
          filePreview={selectedTRFile.preview}
          onStartNew={handleStartNew}
          onUploadAnother={handleUploadAnotherTR}
        />
      )}

      {currentState === 'certificate-upload' && (
        <UploadPage 
          onFilesUploaded={handleCertificateFilesUploaded}
        />
      )}

      {currentState === 'certificate-verification' && (
        <VerificationPage 
          documents={documents}
          onVerificationComplete={handleCertificateVerificationComplete}
          onBack={() => setCurrentState('certificate-upload')}
        />
      )}

      {currentState === 'certificate-results' && (
        <ResultsPage 
          documents={documents}
          onStartNew={handleStartNew}
          onUploadMore={() => setCurrentState('certificate-upload')}
        />
      )}

      {currentState === 'coming-soon' && (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 flex items-center justify-center p-4">
          <div className="text-center max-w-2xl">
            <div className="p-4 bg-yellow-100 rounded-full w-fit mx-auto mb-6">
              <span className="text-4xl">🚧</span>
            </div>
            <h1 className="text-4xl mb-4">Coming Soon!</h1>
            <p className="text-xl text-muted-foreground mb-8">
              This marksheet verification feature is under development.
              <br />
              <span className="text-yellow-600">यह फ़ीचर जल्द ही उपलब्ध होगा!</span>
            </p>
            <button 
              onClick={handleBackToMarksheetOptions}
              className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 text-white rounded-lg hover:from-yellow-700 hover:to-orange-700 transition-colors"
            >
              Back to Options
            </button>
          </div>
        </div>
      )}
    </div>
  );
}