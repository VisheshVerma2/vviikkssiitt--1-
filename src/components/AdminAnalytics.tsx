import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart,
  Activity,
  Users,
  FileText,
  Clock,
  Target,
  Award,
  Building,
  MapPin,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  Eye,
  AlertTriangle,
  CheckCircle,
  Zap,
  Timer
} from 'lucide-react';
import { User, Report } from '../App';
import AdminLayout from './AdminLayout';
import { getTranslations, Language } from '../utils/translations';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
  ComposedChart,
  Legend
} from 'recharts';

interface AdminAnalyticsProps {
  user: User;
  reports: Report[];
  allUsers: User[];
  onNavigate: (page: string) => void;
  onLogout: () => void;
  onUpdateReport: (reportId: string, updates: Partial<Report>) => void;
  language?: Language;
  onLanguageChange?: (language: Language) => void;
}

export default function AdminAnalytics({ 
  user, 
  reports, 
  allUsers, 
  onNavigate, 
  onLogout,
  onUpdateReport,
  language = 'hindi',
  onLanguageChange
}: AdminAnalyticsProps) {
  const t = getTranslations(language);
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('complaints');
  const [realTimeData, setRealTimeData] = useState<any[]>([]);
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);

  // Optimized real-time data update - less frequent to reduce re-renders
  useEffect(() => {
    if (isAutoRefresh) {
      const interval = setInterval(() => {
        // Simulate real-time data updates less frequently
        setRealTimeData(prev => {
          const newEntry = {
            time: new Date().toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' }),
            complaints: Math.floor(Math.random() * 10) + 5,
            resolved: Math.floor(Math.random() * 8) + 2,
            timestamp: Date.now()
          };
          return [...prev, newEntry].slice(-10); // Keep only last 10 entries
        });
      }, 60000); // Update every 60 seconds instead of 30

      return () => clearInterval(interval);
    }
  }, [isAutoRefresh]);

  // Mock analytics data
  const performanceMetrics = {
    totalComplaints: reports.length + 456,
    resolvedComplaints: reports.filter(r => r.status === 'resolved').length + 356,
    pendingComplaints: reports.filter(r => r.status === 'pending').length + 67,
    avgResolutionTime: '3.2 दिन',
    citizenSatisfaction: 4.2,
    workerEfficiency: 78,
    departmentEfficiency: 85,
    responseTime: '2.4 घंटे'
  };

  const monthlyTrends = [
    { month: 'जुलाई', complaints: 312, resolved: 287, efficiency: 92, satisfaction: 4.1 },
    { month: 'अगस्त', complaints: 298, resolved: 276, efficiency: 92.6, satisfaction: 4.2 },
    { month: 'सितंबर', complaints: 334, resolved: 298, efficiency: 89.2, satisfaction: 4.0 },
    { month: 'अक्टूबर', complaints: 289, resolved: 267, efficiency: 92.4, satisfaction: 4.3 },
    { month: 'नवंबर', complaints: 276, resolved: 259, efficiency: 93.8, satisfaction: 4.4 },
    { month: 'दिसंबर', complaints: 298, resolved: 284, efficiency: 95.3, satisfaction: 4.5 },
    { month: 'जनवरी', complaints: 267, resolved: 251, efficiency: 94.0, satisfaction: 4.2 }
  ];

  const departmentAnalytics = [
    { name: 'स्वास्थ्य', complaints: 67, resolved: 62, efficiency: 92.5, budget: 3000000, rating: 4.8 },
    { name: 'विद्युत', complaints: 78, resolved: 69, efficiency: 88.5, budget: 2000000, rating: 4.6 },
    { name: 'जल', complaints: 123, resolved: 103, efficiency: 83.7, budget: 3500000, rating: 4.3 },
    { name: 'सफाई', complaints: 156, resolved: 119, efficiency: 76.3, budget: 2500000, rating: 4.1 },
    { name: 'सड़क', complaints: 189, resolved: 128, efficiency: 67.7, budget: 4500000, rating: 3.8 }
  ];

  const categoryDistribution = [
    { name: 'सफाई', value: 35, count: 156, color: '#EF4444' },
    { name: 'सड़क', value: 28, count: 189, color: '#F59E0B' },
    { name: 'विद्युत', value: 18, count: 78, color: '#10B981' },
    { name: 'जल', value: 12, count: 123, color: '#3B82F6' },
    { name: 'स्वास्थ्य', value: 7, count: 67, color: '#8B5CF6' }
  ];

  const areaWiseData = [
    { area: 'सिविल लाइन्स', complaints: 45, resolved: 38, population: 125000, density: 'उच्च' },
    { area: 'किदवई नगर', complaints: 32, resolved: 29, population: 89000, density: 'मध्यम' },
    { area: 'गोविंद नगर', complaints: 28, resolved: 21, population: 67000, density: 'मध्यम' },
    { area: 'ककादेव', complaints: 41, resolved: 31, population: 98000, density: 'उच्च' },
    { area: 'स्वरूप नगर', complaints: 23, resolved: 19, population: 54000, density: 'कम' }
  ];

  const workerProductivity = [
    { name: 'विकास शर्मा', completed: 38, target: 35, efficiency: 108.6, rating: 4.5 },
    { name: 'अनिल कुमार', completed: 25, target: 30, efficiency: 83.3, rating: 4.2 },
    { name: 'संजय वर्मा', completed: 24, target: 25, efficiency: 96.0, rating: 4.7 },
    { name: 'राम प्रसाद', completed: 35, target: 32, efficiency: 109.4, rating: 4.3 },
    { name: 'प्रीति सिंह', completed: 21, target: 20, efficiency: 105.0, rating: 4.8 }
  ];

  const priorityAnalysis = [
    { priority: 'उच्च', count: 23, avgTime: '1.2 दिन', resolved: 19 },
    { priority: 'मध्यम', count: 145, avgTime: '3.4 दिन', resolved: 98 },
    { priority: 'कम', count: 98, avgTime: '5.8 दिन', resolved: 89 }
  ];

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-green-600';
    if (efficiency >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'उच्च': return 'bg-red-100 text-red-800';
      case 'मध्यम': return 'bg-yellow-100 text-yellow-800';
      case 'कम': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const pendingCount = reports.filter(r => r.status === 'pending').length + 23;
  const urgentCount = 7;

  return (
    <AdminLayout
      user={user}
      currentPage="admin-analytics"
      onNavigate={onNavigate}
      onLogout={onLogout}
      pendingCount={pendingCount}
      urgentCount={urgentCount}
      language={language}
      onLanguageChange={onLanguageChange || (() => {})}
    >
      <div className="p-6 space-y-6">
          {/* Header */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 border border-purple-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full">
                    <BarChart3 className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      {language === 'hindi' ? 'एनालिटिक्स डैशबोर्ड' : 'Analytics Dashboard'}
                    </h1>
                    <p className="text-gray-600">
                      {language === 'hindi' ? 'डेटा-चालित अंतर्दृष्टि और प���रदर्शन मेट्रिक्स' : 'Data-driven insights and performance metrics'}
                    </p>
                  </div>
                </div>
                
                {/* Period and Metric Selectors */}
                <div className="flex items-center space-x-4">
                  <select 
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg bg-white/80"
                  >
                    <option value="day">{language === 'hindi' ? 'आज' : 'Today'}</option>
                    <option value="week">{language === 'hindi' ? 'इस सप्ताह' : 'This Week'}</option>
                    <option value="month">{language === 'hindi' ? 'इस महीने' : 'This Month'}</option>
                    <option value="quarter">{language === 'hindi' ? 'इस तिमाही' : 'This Quarter'}</option>
                    <option value="year">{language === 'hindi' ? 'इस वर्ष' : 'This Year'}</option>
                  </select>

                  <select 
                    value={selectedMetric}
                    onChange={(e) => setSelectedMetric(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg bg-white/80"
                  >
                    <option value="complaints">{language === 'hindi' ? 'शिकायतें' : 'Complaints'}</option>
                    <option value="resolution">{language === 'hindi' ? 'समाधान दर' : 'Resolution Rate'}</option>
                    <option value="efficiency">{language === 'hindi' ? 'दक्षता' : 'Efficiency'}</option>
                    <option value="satisfaction">{language === 'hindi' ? 'संतुष्टि' : 'Satisfaction'}</option>
                  </select>
                  
                  <Button
                    variant="outline"
                    onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                    className={`${isAutoRefresh ? 'text-green-600 border-green-200' : 'text-gray-600 border-gray-200'}`}
                  >
                    <RefreshCw className={`h-4 w-4 mr-2 ${isAutoRefresh ? 'animate-spin' : ''}`} />
                    {language === 'hindi' ? 'ऑटो रिफ्रेश' : 'Auto Refresh'}
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="text-blue-600 border-blue-200 hover:bg-blue-50"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    {language === 'hindi' ? 'एक्सपोर्ट' : 'Export'}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Key Performance Indicators */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">
                      {language === 'hindi' ? 'कुल शिकायतें' : 'Total Complaints'}
                    </p>
                    <p className="text-3xl font-bold">{performanceMetrics.totalComplaints}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-xs text-blue-100">
                        {language === 'hindi' ? '+12% इस महीने' : '+12% this month'}
                      </span>
                    </div>
                  </div>
                  <FileText className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">
                      {language === 'hindi' ? 'समाधान दर' : 'Resolution Rate'}
                    </p>
                    <p className="text-3xl font-bold">
                      {Math.round((performanceMetrics.resolvedComplaints / performanceMetrics.totalComplaints) * 100)}%
                    </p>
                    <div className="flex items-center mt-2">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      <span className="text-xs text-green-100">
                        {performanceMetrics.resolvedComplaints} {language === 'hindi' ? 'हल हुईं' : 'resolved'}
                      </span>
                    </div>
                  </div>
                  <Target className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">
                      {language === 'hindi' ? 'औसत समाधान समय' : 'Average Resolution Time'}
                    </p>
                    <p className="text-3xl font-bold">
                      {language === 'hindi' ? performanceMetrics.avgResolutionTime : '3.2 days'}
                    </p>
                    <div className="flex items-center mt-2">
                      <Timer className="h-4 w-4 mr-1" />
                      <span className="text-xs text-purple-100">
                        {language === 'hindi' ? 'लक्ष्य: 5 दिन' : 'Target: 5 days'}
                      </span>
                    </div>
                  </div>
                  <Clock className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm font-medium">
                      {language === 'hindi' ? 'नागरिक संतुष्टि' : 'Citizen Satisfaction'}
                    </p>
                    <p className="text-3xl font-bold">{performanceMetrics.citizenSatisfaction}/5</p>
                    <div className="flex items-center mt-2">
                      <Award className="h-4 w-4 mr-1" />
                      <span className="text-xs text-orange-100">
                        {language === 'hindi' ? '+0.3 से पिछले महीने' : '+0.3 from last month'}
                      </span>
                    </div>
                  </div>
                  <Users className="h-8 w-8 text-white/80" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Charts Section */}
            <div className="lg:col-span-2 space-y-8">
              {/* Monthly Trends */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-orange-200 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      <span>
                        {language === 'hindi' ? 'मासिक प्रदर्शन ट्रेंड' : 'Monthly Performance Trends'}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={monthlyTrends}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis yAxisId="left" />
                          <YAxis yAxisId="right" orientation="right" />
                          <Tooltip />
                          <Legend />
                          <Bar yAxisId="left" dataKey="complaints" fill="#FF9933" name="शिकायतें" />
                          <Bar yAxisId="left" dataKey="resolved" fill="#10B981" name="हल हुईं" />
                          <Line yAxisId="right" type="monotone" dataKey="efficiency" stroke="#8B5CF6" strokeWidth={3} name="दक्षता %" />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Department Analytics */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-orange-200 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Building className="h-5 w-5 text-green-600" />
                      <span>
                        {language === 'hindi' ? 'विभागीय प्रदर्शन विश्लेषण' : 'Department Performance Analysis'}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={departmentAnalytics} layout="horizontal">
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" />
                          <YAxis dataKey="name" type="category" width={80} />
                          <Tooltip />
                          <Bar dataKey="resolved" fill="#10B981" name="हल हुईं" />
                          <Bar dataKey="complaints" fill="#EF4444" name="कुल शिकायतें" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Area-wise Analysis */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-orange-200 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-red-600" />
                      <span>
                        {language === 'hindi' ? 'क्षेत्रवार विश्लेषण' : 'Area-wise Analysis'}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {areaWiseData.map((area, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium">{area.area}</h4>
                              <div className="flex items-center space-x-4">
                                <Badge variant="outline">
                                  {area.density} {language === 'hindi' ? 'घनत्व' : 'density'}
                                </Badge>
                                <span className="text-sm text-gray-600">
                                  {area.population.toLocaleString('hi-IN')} {language === 'hindi' ? 'जनसंख्या' : 'population'}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <span className="text-sm">
                                  {language === 'hindi' ? 'शिकायतें' : 'Complaints'}: {area.complaints}
                                </span>
                                <span className="text-sm text-green-600">
                                  {language === 'hindi' ? 'हल हुईं' : 'Resolved'}: {area.resolved}
                                </span>
                              </div>
                              <div className="w-32">
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full"
                                    style={{ width: `${(area.resolved / area.complaints) * 100}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs text-gray-500">
                                  {Math.round((area.resolved / area.complaints) * 100)}% {language === 'hindi' ? 'दर' : 'rate'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Right Sidebar Analytics */}
            <div className="space-y-6">
              {/* Category Distribution */}
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-orange-200 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <PieChart className="h-5 w-5 text-purple-600" />
                      <span>
                        {language === 'hindi' ? 'श्रेणी वितरण' : 'Category Distribution'}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsPieChart>
                          <Pie
                            data={categoryDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {categoryDistribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-2 mt-4">
                      {categoryDistribution.map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <span className="text-sm">{item.name}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-medium">{item.count}</span>
                            <span className="text-xs text-gray-500 ml-1">({item.value}%)</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Worker Productivity */}
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-orange-200 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <span>
                        {language === 'hindi' ? 'कर्मचारी उत्पादकता' : 'Worker Productivity'}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {workerProductivity.map((worker, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-sm">{worker.name}</h4>
                            <div className="flex items-center space-x-1">
                              <Award className="h-3 w-3 text-yellow-500" />
                              <span className="text-xs">{worker.rating}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>
                              {language === 'hindi' ? 'पूर्ण' : 'Completed'}: {worker.completed}/{worker.target}
                            </span>
                            <span className={`font-medium ${getEfficiencyColor(worker.efficiency)}`}>
                              {worker.efficiency.toFixed(1)}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div
                              className={`h-2 rounded-full ${
                                worker.efficiency >= 90 ? 'bg-green-500' :
                                worker.efficiency >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${Math.min(worker.efficiency, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Priority Analysis */}
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-orange-200 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      <span>
                        {language === 'hindi' ? 'प्राथमिकता विश्लेषण' : 'Priority Analysis'}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {priorityAnalysis.map((priority, index) => (
                        <div key={index} className="p-3 border border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <Badge className={getPriorityColor(priority.priority)}>
                              {priority.priority} {language === 'hindi' ? 'प्राथमिकता' : 'Priority'}
                            </Badge>
                            <span className="text-sm font-medium">
                              {priority.count} {language === 'hindi' ? 'शिकायतें' : 'complaints'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>
                              {language === 'hindi' ? 'हल हुईं' : 'Resolved'}: {priority.resolved}
                            </span>
                            <span>
                              {language === 'hindi' ? 'औसत समय' : 'Avg time'}: {language === 'hindi' ? priority.avgTime : priority.avgTime.replace('दिन', 'days')}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div
                              className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full"
                              style={{ width: `${(priority.resolved / priority.count) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Real-time Activity */}
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.0 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-orange-200 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Activity className="h-5 w-5 text-green-600" />
                      <span>
                        {language === 'hindi' ? 'रीयल-टाइम एक्टिविटी' : 'Real-time Activity'}
                      </span>
                      <Badge className="bg-green-100 text-green-800 ml-auto">
                        {language === 'hindi' ? 'लाइव' : 'Live'}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span>
                          {language === 'hindi' ? 'आज की शिकायतें:' : 'Today\'s Complaints:'}
                        </span>
                        <span className="font-medium text-blue-600">42</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>
                          {language === 'hindi' ? 'सक्रिय कार्यकर्ता:' : 'Active Workers:'}
                        </span>
                        <span className="font-medium text-green-600">28</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>
                          {language === 'hindi' ? 'प्रतिक्रिया समय:' : 'Response Time:'}
                        </span>
                        <span className="font-medium text-purple-600">
                          {language === 'hindi' ? '18 मिनट' : '18 mins'}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
      </div>
    </AdminLayout>
  );
}