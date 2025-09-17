import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, GraduationCap, Building, BookOpen, AlertCircle, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MarksheetOptionsPageProps {
  onBack: () => void;
  onSelectTR: () => void;
  onSelectOther: (type: string) => void;
}

export function MarksheetOptionsPage({ onBack, onSelectTR, onSelectOther }: MarksheetOptionsPageProps) {
  const marksheetOptions = [
    {
      id: 'rbse10',
      title: '10th RBSE',
      description: 'Rajasthan Board Class 10 Marksheet',
      icon: BookOpen,
      color: 'bg-blue-100 text-blue-600 border-blue-200',
      available: false
    },
    {
      id: 'rbse12',
      title: '12th RBSE', 
      description: 'Rajasthan Board Class 12 Marksheet',
      icon: BookOpen,
      color: 'bg-blue-100 text-blue-600 border-blue-200',
      available: false
    },
    {
      id: 'cbse10',
      title: '10th CBSE',
      description: 'Central Board Class 10 Marksheet',
      icon: BookOpen,
      color: 'bg-green-100 text-green-600 border-green-200',
      available: false
    },
    {
      id: 'cbse12',
      title: '12th CBSE',
      description: 'Central Board Class 12 Marksheet',
      icon: BookOpen,
      color: 'bg-green-100 text-green-600 border-green-200',
      available: false
    },
    {
      id: 'tr',
      title: 'College TR',
      description: 'College Transcript/Transfer Certificate',
      icon: GraduationCap,
      color: 'bg-purple-100 text-purple-600 border-purple-200',
      available: true
    },
    {
      id: 'jac',
      title: 'JAC Board',
      description: 'Jharkhand Academic Council',
      icon: Building,
      color: 'bg-orange-100 text-orange-600 border-orange-200',
      available: false
    }
  ];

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
              <h1 className="text-2xl">Select Marksheet Type</h1>
              <p className="text-muted-foreground">Choose the board/council for verification</p>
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
            <h2 className="text-4xl">Marksheet Verification</h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Select your marksheet type from the available boards and councils
            <br />
            <span className="text-purple-600">अपनी मार्कशीट का प्रकार चुनें</span>
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {marksheetOptions.map((option) => (
            <Card 
              key={option.id} 
              className={`group p-6 text-center hover:shadow-xl transition-all duration-300 cursor-pointer ${
                option.available 
                  ? 'border-2 hover:border-purple-300' 
                  : 'opacity-60 cursor-not-allowed border-gray-200'
              }`}
              onClick={() => {
                if (option.available) {
                  if (option.id === 'tr') {
                    onSelectTR();
                  } else {
                    onSelectOther(option.title);
                  }
                }
              }}
            >
              <div className="mb-4">
                <div className={`p-3 ${option.color} rounded-full w-fit mx-auto mb-3 transition-all ${
                  option.available ? 'group-hover:scale-110' : ''
                }`}>
                  <option.icon className="h-8 w-8" />
                </div>
                
                <div className="flex items-center justify-center gap-2 mb-2">
                  <h3 className="text-xl">{option.title}</h3>
                  {option.available ? (
                    <Badge className="bg-green-100 text-green-800 border-green-300">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Available
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-gray-100 text-gray-600">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Coming Soon
                    </Badge>
                  )}
                </div>
                
                <p className="text-muted-foreground text-sm mb-4">
                  {option.description}
                </p>
              </div>

              {option.available ? (
                <Button 
                  className={`w-full ${
                    option.id === 'tr' 
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white' 
                      : 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white'
                  } group-hover:shadow-lg`}
                >
                  Verify Now
                </Button>
              ) : (
                <Button 
                  variant="outline" 
                  className="w-full cursor-not-allowed"
                  disabled
                >
                  Not Available
                </Button>
              )}
              
              {option.id === 'tr' && (
                <p className="text-xs text-green-600 mt-2">
                  ✓ Database Connected
                </p>
              )}
            </Card>
          ))}
        </div>

        {/* Available Feature Highlight */}
        <Card className="p-8 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 max-w-4xl mx-auto mb-8">
          <div className="text-center">
            <div className="flex justify-center items-center gap-3 mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <h3 className="text-2xl text-purple-900">TR Verification Available!</h3>
            </div>
            <p className="text-purple-700 mb-6">
              Currently, we have full database support for College TR (Transcript/Transfer Certificate) verification.
              <br />
              <span className="text-purple-600">फिलहाल हमारे पास कॉलेज TR के लिए पूरा डेटाबेस उपलब्ध है।</span>
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-white rounded-lg">
                <h4 className="text-purple-900 mb-2">OCR Technology</h4>
                <p className="text-sm text-purple-700">
                  Extract student data from TR images automatically
                </p>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <h4 className="text-purple-900 mb-2">Database Matching</h4>
                <p className="text-sm text-purple-700">
                  Compare with our verified student records
                </p>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <h4 className="text-purple-900 mb-2">Instant Results</h4>
                <p className="text-sm text-purple-700">
                  Get verification status in real-time
                </p>
              </div>
            </div>
            
            <Button 
              onClick={onSelectTR}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3"
              size="lg"
            >
              Try TR Verification Now
            </Button>
          </div>
        </Card>

        {/* Coming Soon Section */}
        <Card className="p-6 bg-yellow-50 border-yellow-200 max-w-4xl mx-auto">
          <div className="text-center">
            <h4 className="text-yellow-900 mb-3">Coming Soon | जल्द ही आ रहा है</h4>
            <p className="text-yellow-800 text-sm mb-4">
              We are working on adding database support for RBSE, CBSE, and JAC marksheets. 
              These will be available in future updates.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-2 bg-yellow-100 rounded">
                <span className="text-yellow-700">10th RBSE</span>
              </div>
              <div className="p-2 bg-yellow-100 rounded">
                <span className="text-yellow-700">12th RBSE</span>
              </div>
              <div className="p-2 bg-yellow-100 rounded">
                <span className="text-yellow-700">10th CBSE</span>
              </div>
              <div className="p-2 bg-yellow-100 rounded">
                <span className="text-yellow-700">12th CBSE</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}