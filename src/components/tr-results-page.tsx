import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Download, 
  Share, 
  RotateCcw, 
  Upload,
  Shield,
  Database,
  Clock,
  Eye
} from 'lucide-react';
import { TRVerificationResult } from './tr-processing-page';

interface TRResultsPageProps {
  result: TRVerificationResult;
  file: File;
  filePreview: string;
  onStartNew: () => void;
  onUploadAnother: () => void;
}

export function TRResultsPage({ result, file, filePreview, onStartNew, onUploadAnother }: TRResultsPageProps) {
  const getStatusBadge = () => {
    if (result.isAuthentic) {
      return {
        icon: CheckCircle,
        text: 'Authentic Document',
        textHindi: 'असली दस्तावेज़',
        className: 'bg-green-100 text-green-800 border-green-300'
      };
    } else {
      return {
        icon: XCircle,
        text: 'Likely Fake Document',
        textHindi: 'संदिग्ध दस्तावेज़',
        className: 'bg-red-100 text-red-800 border-red-300'
      };
    }
  };

  const status = getStatusBadge();

  const getFieldMatchIcon = (isMatch: boolean) => {
    return isMatch ? (
      <CheckCircle className="h-4 w-4 text-green-600" />
    ) : (
      <XCircle className="h-4 w-4 text-red-600" />
    );
  };

  const getFieldMatchStatus = (isMatch: boolean) => {
    return isMatch ? 'Match Found' : 'No Match';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${result.isAuthentic ? 'bg-gradient-to-r from-green-600 to-blue-600' : 'bg-gradient-to-r from-red-600 to-orange-600'}`}>
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl">TR Verification Complete</h1>
              <p className="text-muted-foreground">Document analysis and database matching finished</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Result Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className={`p-4 rounded-full ${result.isAuthentic ? 'bg-green-600' : 'bg-red-600'}`}>
              <status.icon className="h-8 w-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl mb-2">Verification Complete!</h2>
              <Badge className={`text-lg px-4 py-2 ${status.className}`}>
                {status.text}
              </Badge>
              <p className="text-muted-foreground mt-2">{status.textHindi}</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Document Preview */}
          <div>
            <h3 className="mb-4">Verified Document</h3>
            
            <Card className="p-4 mb-6">
              <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 mb-4">
                <img 
                  src={filePreview} 
                  alt={file.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-center">
                <p className="truncate mb-1">{file.name}</p>
                <p className="text-sm text-muted-foreground">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 text-center bg-blue-50 border-blue-200">
                <Database className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-blue-900">Database</p>
                <p className="text-xs text-blue-700">Match Status</p>
              </Card>
              <Card className="p-4 text-center bg-purple-50 border-purple-200">
                <Clock className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <p className="text-sm text-purple-900">{result.processingTime.toFixed(1)}s</p>
                <p className="text-xs text-purple-700">Processing Time</p>
              </Card>
            </div>
          </div>

          {/* Verification Details */}
          <div className="lg:col-span-2">
            <h3 className="mb-6">Detailed Analysis</h3>
            
            {/* Extracted Data vs Database Match */}
            <Card className="p-6 mb-6">
              <h4 className="mb-4">Data Comparison Results</h4>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-3">Field</th>
                      <th className="text-left py-2 px-3">Extracted Data</th>
                      <th className="text-center py-2 px-3">Database Match</th>
                      <th className="text-center py-2 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-3 px-3 text-muted-foreground">Student Name</td>
                      <td className="py-3 px-3">{result.extractedData.studentName}</td>
                      <td className="py-3 px-3 text-center">
                        {getFieldMatchIcon(result.databaseMatch.studentName)}
                      </td>
                      <td className="py-3 px-3 text-center text-sm">
                        <span className={result.databaseMatch.studentName ? 'text-green-600' : 'text-red-600'}>
                          {getFieldMatchStatus(result.databaseMatch.studentName)}
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-3 text-muted-foreground">Roll Number</td>
                      <td className="py-3 px-3">{result.extractedData.rollNumber}</td>
                      <td className="py-3 px-3 text-center">
                        {getFieldMatchIcon(result.databaseMatch.rollNumber)}
                      </td>
                      <td className="py-3 px-3 text-center text-sm">
                        <span className={result.databaseMatch.rollNumber ? 'text-green-600' : 'text-red-600'}>
                          {getFieldMatchStatus(result.databaseMatch.rollNumber)}
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-3 text-muted-foreground">Father's Name</td>
                      <td className="py-3 px-3">{result.extractedData.fatherName}</td>
                      <td className="py-3 px-3 text-center">
                        {getFieldMatchIcon(result.databaseMatch.fatherName)}
                      </td>
                      <td className="py-3 px-3 text-center text-sm">
                        <span className={result.databaseMatch.fatherName ? 'text-green-600' : 'text-red-600'}>
                          {getFieldMatchStatus(result.databaseMatch.fatherName)}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 text-muted-foreground">CGPA</td>
                      <td className="py-3 px-3">{result.extractedData.cgpa}</td>
                      <td className="py-3 px-3 text-center">
                        {getFieldMatchIcon(result.databaseMatch.cgpa)}
                      </td>
                      <td className="py-3 px-3 text-center text-sm">
                        <span className={result.databaseMatch.cgpa ? 'text-green-600' : 'text-red-600'}>
                          {getFieldMatchStatus(result.databaseMatch.cgpa)}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Verification Summary */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <Card className={`p-6 ${result.isAuthentic ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-center gap-3 mb-4">
                  <status.icon className={`h-6 w-6 ${result.isAuthentic ? 'text-green-600' : 'text-red-600'}`} />
                  <h4 className={result.isAuthentic ? 'text-green-900' : 'text-red-900'}>
                    {result.isAuthentic ? 'Document Verified' : 'Verification Failed'}
                  </h4>
                </div>
                <p className={`text-sm mb-3 ${result.isAuthentic ? 'text-green-700' : 'text-red-700'}`}>
                  {result.isAuthentic 
                    ? 'All extracted data matches with database records. This document appears to be authentic.'
                    : 'Extracted data does not match with database records. This document may be fake or tampered.'
                  }
                </p>
                <p className={`text-xs ${result.isAuthentic ? 'text-green-600' : 'text-red-600'}`}>
                  {result.isAuthentic 
                    ? 'डेटा मिलान सफल - दस्तावेज़ असली लगता है'
                    : 'डेटा मिलान असफल - दस्तावेज़ संदिग्ध है'
                  }
                </p>
              </Card>

              <Card className="p-6 bg-blue-50 border-blue-200">
                <div className="flex items-center gap-3 mb-4">
                  <AlertCircle className="h-6 w-6 text-blue-600" />
                  <h4 className="text-blue-900">AI Confidence</h4>
                </div>
                <div className="text-center">
                  <p className="text-3xl text-blue-900 mb-2">{result.confidence}%</p>
                  <p className="text-sm text-blue-700">
                    Confidence in verification result
                  </p>
                </div>
              </Card>
            </div>

            {/* Additional Info */}
            <Card className="p-6 bg-yellow-50 border-yellow-200">
              <h4 className="text-yellow-900 mb-3">Important Notes | महत्वपूर्ण सूचना</h4>
              <ul className="text-sm text-yellow-800 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 bg-yellow-600 rounded-full mt-2 shrink-0"></span>
                  This verification is based on OCR extraction and database matching
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 bg-yellow-600 rounded-full mt-2 shrink-0"></span>
                  Results are for reference purposes only
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 bg-yellow-600 rounded-full mt-2 shrink-0"></span>
                  For official verification, contact the issuing institution
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 bg-yellow-600 rounded-full mt-2 shrink-0"></span>
                  यह सत्यापन केवल संदर्भ के लिए है, आधिकारिक सत्यापन के लिए संस्थान से संपर्क करें
                </li>
              </ul>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
          <Button 
            onClick={onUploadAnother}
            size="lg"
            variant="outline"
            className="px-8"
          >
            <Upload className="h-5 w-5 mr-2" />
            Verify Another TR
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="px-8"
          >
            <Download className="h-5 w-5 mr-2" />
            Download Report
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="px-8"
          >
            <Share className="h-5 w-5 mr-2" />
            Share Results
          </Button>
          
          <Button 
            onClick={onStartNew}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8"
          >
            <RotateCcw className="h-5 w-5 mr-2" />
            Start New Verification
          </Button>
        </div>
      </div>
    </div>
  );
}