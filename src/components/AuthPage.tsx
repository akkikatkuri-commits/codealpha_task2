import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Mail, Lock, User, ArrowRight, ShieldCheck, Github } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

interface AuthPageProps {
  onLogin: () => void;
}

export default function AuthPage({ onLogin }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      onLogin();
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <Card className="border-white/10 bg-white/5 backdrop-blur-xl text-white shadow-2xl">
          <CardHeader className="space-y-1 items-center">
            <div className="bg-white/10 p-3 rounded-2xl mb-4">
              <TrendingUp className="text-blue-400" size={32} />
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </CardTitle>
            <CardDescription className="text-gray-400 text-center">
              {isLogin 
                ? 'Enter your credentials to access your sales workspace' 
                : 'Join 500+ enterprises optimizing their marketing ROI'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {isLogin ? (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email or Username</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 text-gray-500" size={18} />
                        <Input 
                          id="email" 
                          type="text" 
                          placeholder="admin@salesnexus.com" 
                          className="pl-10 bg-white/5 border-white/10 focus:border-blue-500/50"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                       <div className="flex items-center justify-between">
                        <Label htmlFor="password" name="Password" className="text-gray-300">Password</Label>
                        <button type="button" className="text-xs text-blue-400 hover:underline">Forgot?</button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 text-gray-500" size={18} />
                        <Input 
                          id="password" 
                          type="password" 
                          placeholder="••••••••" 
                          className="pl-10 bg-white/5 border-white/10 focus:border-blue-500/50"
                          required
                        />
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="signup"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-gray-300 text-xs">First Name</Label>
                        <Input id="firstName" className="bg-white/5 border-white/10 h-9" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-gray-300 text-xs">Last Name</Label>
                        <Input id="lastName" className="bg-white/5 border-white/10 h-9" placeholder="Doe" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-email" className="text-gray-300 text-xs">Email Address</Label>
                      <Input id="signup-email" type="email" className="bg-white/5 border-white/10 h-9" placeholder="john@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="username" className="text-gray-300 text-xs">Username</Label>
                      <Input id="username" className="bg-white/5 border-white/10 h-9" placeholder="johndoe_pro" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password" name="Password" className="text-gray-300 text-xs">Password</Label>
                      <Input id="signup-password" type="password" className="bg-white/5 border-white/10 h-9" placeholder="••••••••" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-11 rounded-xl shadow-lg shadow-blue-500/20"
                disabled={loading}
              >
                {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
                {!loading && <ArrowRight className="ml-2" size={18} />}
              </Button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-[#0A0A0A] px-2 text-gray-500">Enterprise SSO</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="border-white/10 hover:bg-white/5 text-gray-300 text-xs">
                  <Github className="mr-2" size={14} /> Github
                </Button>
                <Button variant="outline" className="border-white/10 hover:bg-white/5 text-gray-300 text-xs">
                   <ShieldCheck className="mr-2" size={14} /> Google
                </Button>
              </div>
            </form>

            <div className="mt-8 text-center text-sm text-gray-500">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-400 font-bold hover:underline"
              >
                {isLogin ? 'Create Account' : 'Sign In'}
              </button>
            </div>
          </CardContent>
        </Card>
        
        <p className="mt-8 text-center text-xs text-gray-600 flex items-center justify-center gap-2">
          Securely handled by <Badge variant="outline" className="text-[10px] py-0 border-gray-600">SalesNexus Vault</Badge>
        </p>
      </motion.div>
    </div>
  );
}
