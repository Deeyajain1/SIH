import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Shield, Eye, EyeOff, Mail, Lock, Users } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface LoginPageProps {
  onLogin: (email: string) => void;
  onSwitchToSignup: () => void;
}

export function LoginPage({ onLogin, onSwitchToSignup }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      onLogin(email);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Image and Branding */}
        <div className="text-center lg:text-left">
          <div className="mb-8">
            <div className="flex justify-center lg:justify-start items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                DocShield
              </h1>
            </div>
            <h2 className="text-3xl mb-4">Welcome Back!</h2>
            <p className="text-xl text-muted-foreground mb-6">
              अपने account में login करें और document verification शुरू करें
            </p>
          </div>

          <div className="hidden lg:block">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1639503547276-90230c4a4198?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpbiUyMHNlY3VyaXR5JTIwdmVyaWZpY2F0aW9ufGVufDF8fHx8MTc1ODA1MDYzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Security Login"
              className="w-full rounded-xl shadow-lg"
            />
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <Shield className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <p className="text-sm">Secure</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <Users className="h-6 w-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm">Trusted</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <Eye className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm">Verified</p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full max-w-md mx-auto">
          <Card className="p-8 shadow-xl border-2 border-blue-100">
            <div className="text-center mb-8">
              <h3 className="mb-2">Login to Your Account</h3>
              <p className="text-muted-foreground">
                Enter your credentials to access the platform
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 text-sm">
                  <input type="checkbox" className="rounded" />
                  <span>Remember me</span>
                </label>
                <button type="button" className="text-sm text-blue-600 hover:text-blue-700">
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Signing in...
                  </div>
                ) : (
                  'Sign In'
                )}
              </Button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={onSwitchToSignup}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    Sign up here
                  </button>
                </p>
              </div>
            </form>

            {/* Demo Credentials */}
            <Card className="mt-6 p-4 bg-yellow-50 border-yellow-200">
              <p className="text-sm text-yellow-800 mb-2">Demo Credentials:</p>
              <p className="text-xs text-yellow-700">Email: demo@docuverify.com</p>
              <p className="text-xs text-yellow-700">Password: demo123</p>
            </Card>
          </Card>
        </div>
      </div>
    </div>
  );
}