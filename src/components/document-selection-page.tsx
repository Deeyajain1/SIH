import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Shield, FileText, Award, GraduationCap, ArrowRight, User, LogOut } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DocumentSelectionPageProps {
  userEmail: string;
  onSelectCertificate: () => void;
  onSelectMarksheet: () => void;
  onLogout: () => void;
}

export function DocumentSelectionPage({ 
  userEmail, 
  onSelectCertificate, 
  onSelectMarksheet, 
  onLogout 
}: DocumentSelectionPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                DocShield 
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>{userEmail}</span>
              </div>
              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Document Verification Portal</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the type of document you want to verify -
            <span className="text-blue-600"> दस्तावेज़ का प्रकार चुनें जिसे आप verify करना चाहते हैं</span>
          </p>
        </div>

        {/* Document Type Selection */}
        <div className="grid md:grid-cols-2 gap -8 max-w-4xl mx-auto">
          {/* Certificate Verification */}
          <Card className="group p-8 text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-300 cursor-pointer">
            <div className="mb-6">
              <div className="p-4 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full w-fit mx-auto mb-4 group-hover:from-blue-200 group-hover:to-blue-300 transition-all">
                <Award className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="text-2xl mb-3">Certificate Verification</h3>
              <p className="text-muted-foreground mb-6">
                Verify professional certificates, achievements, and awards
                <br />
                <span className="text-blue-600">प्रमाणपत्र की सत्यता जांचें</span>
              </p>
            </div>

            <div className="mb-6">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1612215670548-612dd2de09ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwZ3JhZHVhdGlvbiUyMGNlcnRpZmljYXRlJTIwYWNhZGVtaWN8ZW58MXx8fHwxNzU4MDUwNjM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Certificate Verification"
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
            </div>

            <div className="space-y-2 mb-6 text-sm text-muted-foreground">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span>Professional Certificates</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span>Achievement Awards</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span>Course Completion</span>
              </div>
            </div>

            <Button 
              onClick={onSelectCertificate}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white group-hover:shadow-lg"
              size="lg"
            >
              Verify Certificate
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Card>

          {/* Marksheet Verification */}
          <Card className="group p-8 text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-300 cursor-pointer">
            <div className="mb-6">
              <div className="p-4 bg-gradient-to-r from-purple-100 to-purple-200 rounded-full w-fit mx-auto mb-4 group-hover:from-purple-200 group-hover:to-purple-300 transition-all">
                <GraduationCap className="h-12 w-12 text-purple-600" />
              </div>
              <h3 className="text-2xl mb-3">Marksheet Verification</h3>
              <p className="text-muted-foreground mb-6">
                Verify academic marksheets and transcripts from various boards
                <br />
                <span className="text-purple-600">मार्कशीट की सत्यता जांचें</span>
              </p>
            </div>

            <div className="mb-6">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1655438806684-416eb5524772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBkb2N1bWVudHMlMjBtYXJrc2hlZXR8ZW58MXx8fHwxNzU4MDUwNjQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Marksheet Verification"
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
            </div>

            <div className="space-y-2 mb-6 text-sm text-muted-foreground">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <span>RBSE (10th & 12th)</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <span>CBSE (10th & 12th)</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <span>College TR & JAC</span>
              </div>
            </div>

            <Button 
              onClick={onSelectMarksheet}
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white group-hover:shadow-lg"
              size="lg"
            >
              Verify Marksheet
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Card>
        </div>

        {/* Features Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-center mb-8">Why Choose DocuVerify?</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center bg-gradient-to-b from-green-50 to-green-100 border-green-200">
              <div className="p-3 bg-green-600 rounded-full w-fit mx-auto mb-4">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h4 className="mb-2 text-green-900">AI-Powered Security</h4>
              <p className="text-green-700 text-sm">
                Advanced machine learning algorithms for accurate verification
              </p>
            </Card>

            <Card className="p-6 text-center bg-gradient-to-b from-blue-50 to-blue-100 border-blue-200">
              <div className="p-3 bg-blue-600 rounded-full w-fit mx-auto mb-4">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <h4 className="mb-2 text-blue-900">Multiple Formats</h4>
              <p className="text-blue-700 text-sm">
                Support for various document types and educational boards
              </p>
            </Card>

            <Card className="p-6 text-center bg-gradient-to-b from-purple-50 to-purple-100 border-purple-200">
              <div className="p-3 bg-purple-600 rounded-full w-fit mx-auto mb-4">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <h4 className="mb-2 text-purple-900">Instant Results</h4>
              <p className="text-purple-700 text-sm">
                Get verification results in seconds with detailed analysis
              </p>
            </Card>
          </div>
        </div>

        {/* Notice */}
        <Card className="mt-12 p-6 bg-yellow-50 border-yellow-200 max-w-3xl mx-auto">
          <div className="text-center">
            <h4 className="text-yellow-900 mb-2">Important Notice | महत्वपूर्ण सूचना</h4>
            <p className="text-yellow-800 text-sm">
              This platform uses AI technology for document verification. Results are for reference purposes only. 
              For official verification, please contact the issuing authority.
              <br />
              <span className="block mt-2">
                यह प्लेटफॉर्म दस्तावेज़ सत्यापन के लिए AI तकनीक का उपयोग करता है। परिणाम केवल संदर्भ के लिए हैं।
              </span>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}