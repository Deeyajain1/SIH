import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  CheckCircle, 
  AlertCircle, 
  XCircle, 
  FileImage, 
  Download, 
  Share, 
  RotateCcw, 
  Upload,
  Shield,
  TrendingUp,
  Eye,
  AlertTriangle
} from 'lucide-react';
import { DocumentFile } from '../App';

interface ResultsPageProps {
  documents: DocumentFile[];
  onStartNew: () => void;
  onUploadMore: () => void;
}

export function ResultsPage({ documents, onStartNew, onUploadMore }: ResultsPageProps) {
  const [selectedDocument, setSelectedDocument] = useState<DocumentFile | null>(null);

  const getOverallStats = () => {
    const totalDocs = documents.length;
    const authenticDocs = documents.filter(doc => doc.result && doc.result.authenticity >= 80).length;
    const suspiciousDocs = documents.filter(doc => doc.result && doc.result.authenticity >= 60 && doc.result.authenticity < 80).length;
    const fakeDocs = documents.filter(doc => doc.result && doc.result.authenticity < 60).length;
    const avgAuthenticity = documents.reduce((acc, doc) => acc + (doc.result?.authenticity || 0), 0) / totalDocs;

    return { totalDocs, authenticDocs, suspiciousDocs, fakeDocs, avgAuthenticity };
  };

  const getAuthenticityColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getAuthenticityBadge = (score: number) => {
    if (score >= 80) return { variant: 'default' as const, text: 'Authentic', class: 'bg-green-100 text-green-800 border-green-300' };
    if (score >= 60) return { variant: 'secondary' as const, text: 'Suspicious', class: 'bg-yellow-100 text-yellow-800 border-yellow-300' };
    return { variant: 'destructive' as const, text: 'Likely Fake', class: 'bg-red-100 text-red-800 border-red-300' };
  };

  const stats = getOverallStats();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex justify-center items-center gap-3 mb-4">
          <div className="p-3 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Verification Complete!
          </h1>
        </div>
        <p className="text-xl text-muted-foreground">
          {documents.length} documents analyzed with AI-powered verification
        </p>
      </div>

      {/* Overall Statistics */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 text-center bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="p-3 bg-green-600 rounded-full w-fit mx-auto mb-3">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <p className="text-2xl text-green-900 mb-1">{stats.authenticDocs}</p>
          <p className="text-green-700">Authentic Documents</p>
        </Card>

        <Card className="p-6 text-center bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div className="p-3 bg-yellow-600 rounded-full w-fit mx-auto mb-3">
            <AlertCircle className="h-6 w-6 text-white" />
          </div>
          <p className="text-2xl text-yellow-900 mb-1">{stats.suspiciousDocs}</p>
          <p className="text-yellow-700">Suspicious Documents</p>
        </Card>

        <Card className="p-6 text-center bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <div className="p-3 bg-red-600 rounded-full w-fit mx-auto mb-3">
            <XCircle className="h-6 w-6 text-white" />
          </div>
          <p className="text-2xl text-red-900 mb-1">{stats.fakeDocs}</p>
          <p className="text-red-700">Likely Fake</p>
        </Card>

        <Card className="p-6 text-center bg-gradient-to-br from-blue-50 to-purple-100 border-blue-200">
          <div className="p-3 bg-blue-600 rounded-full w-fit mx-auto mb-3">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <p className="text-2xl text-blue-900 mb-1">{Math.round(stats.avgAuthenticity)}%</p>
          <p className="text-blue-700">Average Score</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Documents List */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3>Verification Results ({documents.length} documents)</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline" size="sm">
                <Share className="h-4 w-4 mr-2" />
                Share Results
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {documents.map((doc) => {
              const badge = getAuthenticityBadge(doc.result?.authenticity || 0);
              
              return (
                <Card 
                  key={doc.id} 
                  className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                    selectedDocument?.id === doc.id ? 'ring-2 ring-blue-500 border-blue-300' : ''
                  }`}
                  onClick={() => setSelectedDocument(doc)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                      <img 
                        src={doc.preview} 
                        alt={doc.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <p className="truncate">{doc.name}</p>
                        <Badge className={badge.class}>
                          {badge.text}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground mb-1">
                            Authenticity Score
                          </p>
                          <div className="flex items-center gap-2">
                            <Progress 
                              value={doc.result?.authenticity || 0} 
                              className="flex-1 h-2"
                            />
                            <span className={`text-sm ${getAuthenticityColor(doc.result?.authenticity || 0)}`}>
                              {doc.result?.authenticity}%
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Confidence</p>
                          <p className="text-sm">{doc.result?.confidence}%</p>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Document Details */}
        <div>
          <h3 className="mb-4">Document Details</h3>
          
          {selectedDocument ? (
            <div className="space-y-4">
              <Card className="p-4">
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 mb-4">
                  <img 
                    src={selectedDocument.preview} 
                    alt={selectedDocument.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="mb-2">{selectedDocument.name}</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Document Type: {selectedDocument.result?.documentType}
                </p>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm">Authenticity Score</span>
                      <span className={`text-sm ${getAuthenticityColor(selectedDocument.result?.authenticity || 0)}`}>
                        {selectedDocument.result?.authenticity}%
                      </span>
                    </div>
                    <Progress value={selectedDocument.result?.authenticity || 0} />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm">AI Confidence</span>
                      <span className="text-sm text-blue-600">
                        {selectedDocument.result?.confidence}%
                      </span>
                    </div>
                    <Progress value={selectedDocument.result?.confidence || 0} />
                  </div>
                </div>
              </Card>

              {selectedDocument.result?.issues && selectedDocument.result.issues.length > 0 && (
                <Card className="p-4 bg-yellow-50 border-yellow-200">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <h4 className="text-yellow-900">Issues Detected</h4>
                  </div>
                  <ul className="space-y-1">
                    {selectedDocument.result.issues.map((issue, index) => (
                      <li key={index} className="text-sm text-yellow-800 flex items-start gap-2">
                        <span className="w-1 h-1 bg-yellow-600 rounded-full mt-2 shrink-0"></span>
                        {issue}
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              <Card className="p-4 bg-blue-50 border-blue-200">
                <h4 className="text-blue-900 mb-3">Verification Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blue-700">Overall Assessment:</span>
                    <span className="text-blue-900">
                      {getAuthenticityBadge(selectedDocument.result?.authenticity || 0).text}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Processing Time:</span>
                    <span className="text-blue-900">~2.3 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">AI Model Version:</span>
                    <span className="text-blue-900">DocuVerify v2.1</span>
                  </div>
                </div>
              </Card>
            </div>
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              <FileImage className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Select a document to view details</p>
              <p className="text-sm">Click on any document from the list</p>
            </Card>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4 mt-12">
        <Button 
          onClick={onUploadMore}
          size="lg"
          variant="outline"
          className="px-8"
        >
          <Upload className="h-5 w-5 mr-2" />
          Upload More Documents
        </Button>
        <Button 
          onClick={onStartNew}
          size="lg"
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
        >
          <RotateCcw className="h-5 w-5 mr-2" />
          Start New Verification
        </Button>
      </div>
    </div>
  );
}