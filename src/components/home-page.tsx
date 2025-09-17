import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Shield, FileCheck, Zap, Users } from 'lucide-react';

interface HomePageProps {
  onStartVerification: () => void;
}

export function HomePage({ onStartVerification }: HomePageProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Advanced Document Verification System - आपके दस्तावेजों की प्रामाणिकता की जांच करें
        </p>
        <p className="text-lg text-muted-foreground mt-2">
          बिना मूल दस्तावेज से तुलना के, AI के साथ तुरंत verification करें
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2 hover:border-blue-200">
          <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-4">
            <FileCheck className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="mb-2">Multiple Documents</h3>
          <p className="text-muted-foreground">
            एक साथ कई documents upload करें और batch verification करें
          </p>
        </Card>

        <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2 hover:border-purple-200">
          <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-4">
            <Zap className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="mb-2">Instant Results</h3>
          <p className="text-muted-foreground">
            AI-powered analysis से मिनटों में percentage के साथ results
          </p>
        </Card>

        <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2 hover:border-green-200">
          <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
            <Users className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="mb-2">Easy to Use</h3>
          <p className="text-muted-foreground">
            Simple interface जो किसी भी user के लिए आसान है
          </p>
        </Card>
      </div>

      {/* Main CTA */}
      <div className="text-center">
        <Card className="p-8 max-w-2xl mx-auto bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
          <h2 className="mb-4">Ready to Verify Your Documents?</h2>
          <p className="text-muted-foreground mb-6">
            Upload your documents and get instant authenticity scores with detailed analysis
          </p>
          <Button 
            onClick={onStartVerification}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3"
          >
            Start Verification Process
          </Button>
        </Card>
      </div>

      {/* Supported Documents */}
      <div className="mt-12 text-center">
        <h3 className="mb-4 text-muted-foreground">Supported Document Types</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {['Aadhaar Card', 'PAN Card', 'Passport', 'Driving License', 'Voter ID', 'Bank Statements'].map((doc) => (
            <span key={doc} className="px-4 py-2 bg-white rounded-full border text-sm shadow-sm">
              {doc}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}