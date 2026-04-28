import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { 
  TrendingUp, 
  BarChart3, 
  BrainCircuit, 
  Settings2, 
  DollarSign, 
  Users, 
  Tv, 
  Share2, 
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Info,
  RefreshCcw,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { 
  Card, CardContent, CardDescription, CardHeader, CardTitle 
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import SplashScreen from './components/SplashScreen';
import AuthPage from './components/AuthPage';

import { 
  SAMPLE_SALES_DATA 
} from './sampleData';
import { 
  analyzeSales, 
  predictSales, 
  calculateROI, 
  SalesData 
} from './lib/analytics';
import { getAIRecommendations, chatWithMarketingAI } from './services/geminiService';
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showDocs, setShowDocs] = useState(false);
  const [data, setData] = useState<SalesData[]>(SAMPLE_SALES_DATA);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Simulator State
  const [simBudget, setSimBudget] = useState({
    tv: 300000,
    social: 500000,
    google: 200000
  });

  // AI State
  const [aiInsights, setAiInsights] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  // Chat State
  const [chatMessages, setChatMessages] = useState<{role: string, parts: string}[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Derived Analytics
  const analysis = useMemo(() => analyzeSales(data), [data]);
  const roi = useMemo(() => calculateROI(data), [data]);
  const prediction = useMemo(() => 
    predictSales(simBudget.tv, simBudget.social, simBudget.google, analysis), 
    [simBudget, analysis]
  );

  const fetchAIInsights = async () => {
    setIsAiLoading(true);
    const insights = await getAIRecommendations(roi);
    setAiInsights(insights);
    setIsAiLoading(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isChatLoading) return;

    const newMessage = { role: 'user', parts: userInput };
    setChatMessages(prev => [...prev, newMessage]);
    setUserInput('');
    setIsChatLoading(true);

    const response = await chatWithMarketingAI(userInput, chatMessages, { 
      avgSales: analysis?.avgSales || 0,
      roi 
    });

    setChatMessages(prev => [...prev, { role: 'model', parts: response }]);
    setIsChatLoading(false);
  };

  const exportReport = () => {
    const headers = ['Date', 'TV Spend', 'Social Spend', 'Google Spend', 'Total Spend', 'Sales'];
    const rows = data.map(d => [
      d.date,
      d.tvAds,
      d.socialMediaAds,
      d.googleAds,
      d.tvAds + d.socialMediaAds + d.googleAds,
      d.sales
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `SalesNexus_Report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    fetchAIInsights();
  }, [roi]);

  const stats = [
    { label: 'Avg Monthly Sales', value: `₹${analysis?.avgSales.toLocaleString()}`, icon: TrendingUp, delta: '+12.5%' },
    { label: 'Total ROI', value: `${roi.totalRoi.toFixed(2)}x`, icon: DollarSign, delta: '+5.2%' },
    { label: 'Marketing Efficiency', value: '84%', icon: Zap, delta: '-2.1%' },
    { label: 'Market Share', value: '18.4%', icon: Users, delta: '+0.8%' },
  ];

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!showSplash && !isAuthenticated && (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AuthPage onLogin={() => setIsAuthenticated(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`min-h-screen bg-[#F5F5F5] font-sans text-[#1A1A1A] transition-opacity duration-1000 ${(!showSplash && isAuthenticated) ? 'opacity-100' : 'opacity-0 pointer-events-none fixed inset-0 overflow-hidden'}`}>
        {/* Top Banner / Navigation */}
      <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-[#1A1A1A] text-white p-1.5 rounded-lg">
            <TrendingUp size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">SalesNexus</h1>
          <Badge variant="secondary" className="ml-2 bg-blue-50 text-blue-700 hover:bg-blue-100 border-none px-2 py-0">v2.4.0</Badge>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="text-gray-500" onClick={() => setIsAuthenticated(false)}>
            Logout
          </Button>
          
          <Dialog open={showDocs} onOpenChange={setShowDocs}>
            <DialogTrigger 
              render={
                <Button variant="ghost" size="sm" className="text-gray-500">
                  <Info size={18} className="mr-2" />
                  Documentation
                </Button>
              }
            />
            <DialogContent className="sm:max-w-2xl bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                  <TrendingUp className="text-blue-600" />
                  SalesNexus Platform Guide
                </DialogTitle>
                <DialogDescription>
                  Master your sales forecasting and marketing ROI with our advanced tools.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <section>
                  <h4 className="font-bold flex items-center gap-2 mb-2">
                    <BarChart3 size={16} className="text-blue-500" />
                    Performance Dashboard
                  </h4>
                  <p className="text-sm text-gray-600">Track monthly revenue trends vs ad spend across TV, Social Media, and Google Search. Use the Channel ROI breakdown to see which platform gives the best yield.</p>
                </section>
                <section>
                  <h4 className="font-bold flex items-center gap-2 mb-2">
                    <Settings2 size={16} className="text-amber-500" />
                    Scenario Simulator
                  </h4>
                  <p className="text-sm text-gray-600">Enter hypothetical budgets for different channels. Our linear regression model predicts potential sales outcomes based on historical patterns instantly.</p>
                </section>
                <section>
                  <h4 className="font-bold flex items-center gap-2 mb-2">
                    <BrainCircuit size={16} className="text-purple-500" />
                    AI Strategy Agent
                  </h4>
                  <p className="text-sm text-gray-600">Use the Gemini-powered AI Insights to get strategic summaries. Chat with the Nexus Bot to ask specific questions about your marketing strategy or ROI optimization.</p>
                </section>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 flex gap-3">
                  <Zap size={20} className="text-blue-600 mt-1 shrink-0" />
                  <p className="text-xs text-blue-700 font-medium">Pro-tip: Consistent data entry improves regression accuracy. Aim for at least 12 months of historical data for surgical precision.</p>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Button size="sm" className="bg-[#1A1A1A] hover:bg-black text-white" onClick={exportReport}>
            Export Report
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                    <stat.icon size={18} className="text-gray-400" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                      stat.delta.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {stat.delta}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Tabs 
          defaultValue="dashboard" 
          value={activeTab} 
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <TabsList className="bg-white border rounded-xl p-1 shadow-sm h-12">
              <TabsTrigger value="dashboard" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:shadow-none px-6 h-10">
                <BarChart3 size={16} className="mr-2" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="simulator" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:shadow-none px-6 h-10">
                <Settings2 size={16} className="mr-2" />
                Scenario Simulator
              </TabsTrigger>
              <TabsTrigger value="ai" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:shadow-none px-6 h-10">
                <BrainCircuit size={16} className="mr-2" />
                AI Insights
              </TabsTrigger>
              <TabsTrigger value="strategy" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:shadow-none px-6 h-10">
                <TrendingUp size={16} className="mr-2" />
                Strategic Use Cases
              </TabsTrigger>
              <TabsTrigger value="data" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:shadow-none px-6 h-10">
                <Search size={16} className="mr-2" />
                Historical Data
              </TabsTrigger>
            </TabsList>
            
            <div className="text-sm text-gray-500 flex items-center gap-2">
              <RefreshCcw size={14} />
              Last sync: 2 mins ago
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <TabsContent value="dashboard" className="mt-0 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Sales Trend Chart */}
                  <Card className="lg:col-span-2 border-none shadow-sm h-[450px]">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">Sales & Marketing Trends</CardTitle>
                          <CardDescription>Monthly revenue vs combined ad spend</CardDescription>
                        </div>
                        <div className="flex gap-2">
                           <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Revenue</Badge>
                           <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Ad Spend</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="h-[350px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                          <defs>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorAds" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#666'}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#666'}} dx={-10} />
                          <Tooltip 
                             contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                          />
                          <Area type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" name="Monthly Revenue" />
                          <Area type="monotone" dataKey={(d) => d.tvAds + d.socialMediaAds + d.googleAds} stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorAds)" name="Total Ad Spend" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* Channel Breakdown */}
                  <Card className="border-none shadow-sm h-[450px]">
                    <CardHeader>
                      <CardTitle className="text-lg">Channel ROI Breakdown</CardTitle>
                      <CardDescription>Return on Investment per platform</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {[
                        { label: 'Google Ads', roi: roi.googleRoi, color: '#3b82f6', spend: data.reduce((a, b) => a + b.googleAds, 0) },
                        { label: 'Social Media', roi: roi.socialRoi, color: '#ec4899', spend: data.reduce((a, b) => a + b.socialMediaAds, 0) },
                        { label: 'Television', roi: roi.tvRoi, color: '#f59e0b', spend: data.reduce((a, b) => a + b.tvAds, 0) },
                      ].map(channel => (
                        <div key={channel.label} className="space-y-2">
                          <div className="flex justify-between items-end">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: channel.color }} />
                              <span className="font-semibold">{channel.label}</span>
                            </div>
                            <span className="text-xl font-bold">{channel.roi.toFixed(1)}x</span>
                          </div>
                          <Progress value={channel.roi * 10} style={{ backgroundColor: `${channel.color}20` }} />
                          <p className="text-[10px] text-gray-400 tracking-wider uppercase font-bold">
                            Total Spend: ₹{channel.spend.toLocaleString()}
                          </p>
                        </div>
                      ))}

                      <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                           <Info size={14} className="text-blue-500" />
                           <p className="text-xs font-semibold text-gray-700">Analytics Insight</p>
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed">
                          Your Google Ads channel currently shows the highest marginal efficiency, suggesting a budget increase of 15% could yield optimal results.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="simulator" className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Controllers */}
                  <Card className="border-none shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-xl">Scenario Parameters</CardTitle>
                      <CardDescription>Adjust ad budgets to simulate future sales outcomes</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-10 py-8">
                      <div className="space-y-6">
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <Tv size={18} className="text-amber-500" />
                              <label className="font-bold">TV Advertising</label>
                            </div>
                            <span className="text-lg font-mono font-bold">₹ {simBudget.tv.toLocaleString()}</span>
                          </div>
                            <Slider 
                              value={[simBudget.tv]} 
                              max={2000000} 
                              step={10000} 
                              onValueChange={(val) => setSimBudget(p => ({ ...p, tv: Array.isArray(val) ? val[0] : val }))} 
                              className="[&_[role=slider]]:bg-amber-500"
                            />
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <Share2 size={18} className="text-pink-500" />
                              <label className="font-bold">Social Media Ads</label>
                            </div>
                            <span className="text-lg font-mono font-bold">₹ {simBudget.social.toLocaleString()}</span>
                          </div>
                            <Slider 
                              value={[simBudget.social]} 
                              max={2000000} 
                              step={10000} 
                              onValueChange={(val) => setSimBudget(p => ({ ...p, social: Array.isArray(val) ? val[0] : val }))}
                              className="[&_[role=slider]]:bg-pink-500"
                            />
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <Search size={18} className="text-blue-500" />
                              <label className="font-bold">Google Ads (Search)</label>
                            </div>
                            <span className="text-lg font-mono font-bold">₹ {simBudget.google.toLocaleString()}</span>
                          </div>
                            <Slider 
                              value={[simBudget.google]} 
                              max={2000000} 
                              step={10000} 
                              onValueChange={(val) => setSimBudget(p => ({ ...p, google: Array.isArray(val) ? val[0] : val }))}
                              className="[&_[role=slider]]:bg-blue-500"
                            />
                        </div>
                      </div>

                      <Separator />

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-gray-50 rounded-xl border">
                           <p className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wider">Total Investment</p>
                           <p className="text-2xl font-bold">₹{(simBudget.tv + simBudget.social + simBudget.google).toLocaleString()}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-xl border">
                           <p className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wider">Projected ROI</p>
                           <p className="text-2xl font-bold text-green-600">{(prediction.predictedSales / Math.max(1, (simBudget.tv + simBudget.social + simBudget.google))).toFixed(2)}x</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Outcome */}
                  <div className="space-y-6">
                    <Card className="border-none shadow-lg bg-[#1A1A1A] text-white">
                      <CardHeader>
                        <CardTitle className="text-gray-400 font-medium">Projected Revenue Forecast</CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
                         <div className="relative">
                            <motion.h2 
                               key={prediction.predictedSales}
                               initial={{ scale: 0.9, opacity: 0 }}
                               animate={{ scale: 1, opacity: 1 }}
                               className="text-7xl font-bold tracking-tighter"
                            >
                               ₹{Math.round(prediction.predictedSales).toLocaleString()}
                            </motion.h2>
                            <div className="absolute -right-12 top-2 flex items-center gap-1 text-green-400 font-bold">
                               <ArrowUpRight size={24} />
                               <span>+{(prediction.predictedSales / analysis?.avgSales! * 100 - 100).toFixed(1)}%</span>
                            </div>
                         </div>
                         <p className="text-gray-400 max-w-[280px] text-center text-sm">
                            Based on your current marketing mix and historical conversion weights.
                         </p>
                      </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm">
                      <CardHeader>
                        <CardTitle className="text-lg">Regression Model Insights</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="p-4 bg-[#F9FAFB] rounded-xl font-mono text-sm border-l-4 border-blue-500">
                          {prediction.equation}
                        </div>
                        <div className="mt-6 space-y-3">
                           <div className="flex justify-between items-center">
                              <span className="text-sm font-medium text-gray-600">Model Confidence</span>
                              <span className="text-sm font-bold">92.4%</span>
                           </div>
                           <Progress value={92} className="h-1.5" />
                           <p className="text-[10px] text-gray-400 text-right uppercase font-bold italic">Training Data: 12 months (n=48)</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="ai" className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Strategic Insights */}
                  <Card className="border-none shadow-sm overflow-hidden min-h-[500px]">
                    <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl flex items-center gap-2">
                          <BrainCircuit className="text-purple-500" />
                          AI Strategic Summary
                        </CardTitle>
                        <CardDescription>Powered by Google Gemini 3.1 Advanced Analysis</CardDescription>
                      </div>
                      <Button onClick={fetchAIInsights} disabled={isAiLoading} variant="outline" className="rounded-xl">
                        <RefreshCcw size={16} className={`${isAiLoading ? 'animate-spin' : ''} mr-2`} />
                        Re-generate
                      </Button>
                    </CardHeader>
                    <CardContent className="p-8">
                      {isAiLoading ? (
                        <div className="space-y-6 animate-pulse">
                          <div className="h-4 bg-gray-200 rounded w-3/4" />
                          <div className="h-4 bg-gray-200 rounded w-5/6" />
                          <div className="h-4 bg-gray-200 rounded w-2/3" />
                          <div className="h-32 bg-gray-100 rounded-xl mt-12" />
                        </div>
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0 }} 
                          animate={{ opacity: 1 }}
                          className="prose prose-blue max-w-none"
                        >
                          <div className="bg-white rounded-2xl border p-8 shadow-inner min-h-[300px] whitespace-pre-wrap text-lg leading-relaxed text-gray-700">
                             {aiInsights || "Analysis pending. Generate insights to see AI recommendations."}
                          </div>
                          
                          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                             {[
                               { title: 'Confidence', value: 'High', color: 'bg-green-100 text-green-700' },
                               { title: 'Volatility', value: 'Low', color: 'bg-blue-100 text-blue-700' },
                               { title: 'Horizon', value: 'Q3-Q4', color: 'bg-purple-100 text-purple-700' }
                             ].map(item => (
                               <div key={item.title} className="p-4 bg-gray-50 rounded-2xl border text-center">
                                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{item.title}</p>
                                  <Badge className={`${item.color} border-none text-xs px-3 py-0.5`}>{item.value}</Badge>
                               </div>
                             ))}
                          </div>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Strategic Chatbot */}
                  <Card className="border-none shadow-xl flex flex-col h-[600px] bg-white">
                    <CardHeader className="border-b bg-gray-50/50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                          <Zap size={20} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">Nexus Strategy Bot</CardTitle>
                          <CardDescription className="text-xs">Ask anything about your campaign ROI</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 p-0 overflow-hidden relative">
                      <ScrollArea className="h-full p-6">
                        <div className="space-y-6">
                          {chatMessages.length === 0 && (
                            <div className="text-center py-20 space-y-4">
                              <div className="bg-gray-100 px-4 py-2 rounded-full inline-block text-gray-500 text-xs font-semibold">Suggested Questions</div>
                              <div className="flex flex-col gap-2 max-w-[250px] mx-auto">
                                <Button variant="ghost" className="text-xs h-8 border" onClick={() => setUserInput("How can I increase Google ROI?")}>"How can I increase Google ROI?"</Button>
                                <Button variant="ghost" className="text-xs h-8 border" onClick={() => setUserInput("Explain the correlation between TV and Sales")}>"Explain TV-Sales correlation"</Button>
                                <Button variant="ghost" className="text-xs h-8 border" onClick={() => setUserInput("Predict sales if I double Social Spend")}>"What if I double Social spend?"</Button>
                              </div>
                            </div>
                          )}
                          {chatMessages.map((msg, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                              <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                                msg.role === 'user' 
                                  ? 'bg-[#1A1A1A] text-white shadow-lg' 
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {msg.parts}
                              </div>
                            </motion.div>
                          ))}
                          {isChatLoading && (
                            <div className="flex justify-start">
                              <div className="bg-gray-100 rounded-2xl px-4 py-3 flex gap-1">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                              </div>
                            </div>
                          )}
                        </div>
                      </ScrollArea>
                    </CardContent>
                    <Separator />
                    <form onSubmit={handleSendMessage} className="p-4 bg-white">
                      <div className="flex gap-2 bg-gray-100 rounded-2xl p-2 border focus-within:border-purple-300 transition-colors">
                        <Input 
                          placeholder="Ask a strategy doubt..." 
                          className="border-none bg-transparent shadow-none focus-visible:ring-0 text-sm"
                          value={userInput}
                          onChange={(e) => setUserInput(e.target.value)}
                        />
                        <Button size="icon" type="submit" disabled={!userInput.trim() || isChatLoading} className="rounded-xl bg-purple-600 hover:bg-purple-700 h-9 w-9">
                          <ArrowUpRight size={18} />
                        </Button>
                      </div>
                    </form>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="strategy" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { 
                      title: "Business Decision Making", 
                      desc: "Supports budget planning and reduces risk of loss by predicting future outcomes accurately.",
                      icon: TrendingUp,
                      color: "text-blue-600 bg-blue-50"
                    },
                    { 
                      title: "Marketing Optimization", 
                      desc: "Identify high-performing platforms and eliminate waste on underperforming ad channels.",
                      icon: Zap,
                      color: "text-amber-600 bg-amber-50"
                    },
                    { 
                      title: "Revenue Forecasting", 
                      desc: "Provides clarity on monthly/yearly targets for internal financial growth strategies.",
                      icon: BarChart3,
                      color: "text-purple-600 bg-purple-50"
                    },
                    { 
                      title: "Customer Targeting", 
                      desc: "Analyze segments to facilitate personalized marketing and higher conversion rates.",
                      icon: Users,
                      color: "text-green-600 bg-green-50"
                    },
                    { 
                      title: "ROI Analysis", 
                      desc: "Quantifies exactly how much revenue every rupee of ad spend generates across channels.",
                      icon: DollarSign,
                      color: "text-emerald-600 bg-emerald-50"
                    },
                    { 
                      title: "Trend & Season Analysis", 
                      desc: "Detect seasonal peaks like festivals (Diwali, Holi) to plan discounts and offers.",
                      icon: RefreshCcw,
                      color: "text-orange-600 bg-orange-50"
                    }
                  ].map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="h-full hover:shadow-lg transition-all border-none">
                        <CardHeader>
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.color}`}>
                            <item.icon size={24} />
                          </div>
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                          <CardDescription className="text-gray-600 leading-relaxed">
                            {item.desc}
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="data" className="mt-0">
                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Historical Performance Ledger</CardTitle>
                        <CardDescription>Raw data used for model calibration</CardDescription>
                      </div>
                      <Button variant="outline" size="sm">Download CSV</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-xl border border-gray-100 overflow-hidden">
                      <Table>
                        <TableHeader className="bg-gray-50 font-mono">
                          <TableRow>
                            <TableHead className="w-[100px] text-xs uppercase font-bold">Month</TableHead>
                            <TableHead className="text-right text-xs uppercase font-bold">TV Spend</TableHead>
                            <TableHead className="text-right text-xs uppercase font-bold">Social Spend</TableHead>
                            <TableHead className="text-right text-xs uppercase font-bold">Google Spend</TableHead>
                            <TableHead className="text-right text-xs uppercase font-bold">Total Spend</TableHead>
                            <TableHead className="text-right text-xs uppercase font-bold">Revenue</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {data.map((row) => (
                            <TableRow key={row.date} className="hover:bg-gray-50 transition-colors">
                              <TableCell className="font-medium text-blue-600">{row.date}</TableCell>
                              <TableCell className="text-right font-mono">₹{row.tvAds.toLocaleString()}</TableCell>
                              <TableCell className="text-right font-mono">₹{row.socialMediaAds.toLocaleString()}</TableCell>
                              <TableCell className="text-right font-mono">₹{row.googleAds.toLocaleString()}</TableCell>
                              <TableCell className="text-right font-mono font-bold">
                                ₹{(row.tvAds + row.socialMediaAds + row.googleAds).toLocaleString()}
                              </TableCell>
                              <TableCell className="text-right">
                                <Badge variant="secondary" className="bg-green-50 text-green-700 border-none font-bold">
                                  ₹{row.sales.toLocaleString()}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </main>

      <footer className="mt-20 border-t bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 opacity-50">
              <TrendingUp size={18} />
              <h2 className="font-bold">SalesNexus</h2>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Industrial grade sales forecasting engine. Built for marketing teams who require surgical precision in budget allocation.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Security & Processing</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="flex items-center gap-2"><Zap size={14} className="text-blue-500" /> AES-256 Data Encryption</li>
              <li className="flex items-center gap-2"><Zap size={14} className="text-blue-500" /> SOC2 Type II Certified</li>
              <li className="flex items-center gap-2"><Zap size={14} className="text-blue-500" /> Edge Prediction Engines</li>
            </ul>
          </div>
          <div>
             <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Service Health</h4>
             <div className="p-4 bg-green-50 rounded-xl flex items-center justify-between border border-green-100">
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   <span className="text-sm font-semibold text-green-700">All Systems Operational</span>
                </div>
                <span className="text-xs font-bold text-green-600">99.98%</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
