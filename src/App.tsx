import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SafeComponent from './components/SafeComponent';
import LoadingSpinner from './components/LoadingSpinner';
import LoginPage from './components/LoginPage';
import RegistrationPage from './components/RegistrationPage';
import Dashboard from './components/Dashboard_Fixed';
import MobileDashboard from './components/MobileDashboard';
import HistoryPage from './components/HistoryPage';
import MapPage from './components/MapPage';
import ProfilePage from './components/EnhancedProfilePageWithLanguageToggle';
import AdminLoginPage from './components/AdminLoginPage';
import AdminDashboard from './components/AdminDashboard';
import AdminComplaints from './components/AdminComplaints';
import AdminDepartments from './components/AdminDepartments';
import AdminWorkers from './components/AdminWorkers';
import AdminMapView from './components/AdminMapView';
import AdminReports from './components/AdminReports';
import AdminAnalytics from './components/AdminAnalytics';
import AdminNotifications from './components/EnhancedAdminNotifications';
import AdminSettings from './components/EnhancedAdminSettings';
import FieldWorkerDashboard from './components/EnhancedFieldWorkerDashboard';
import FieldWorkerNotifications from './components/FieldWorkerNotifications';
import FieldWorkerProfile from './components/FieldWorkerProfile';
import DepartmentHeadDashboard from './components/DepartmentHeadDashboard';
import DepartmentHeadNotifications from './components/DepartmentHeadNotifications';
import DepartmentHeadProfile from './components/DepartmentHeadProfile';
import DistrictMagistrateDashboard from './components/DistrictMagistrateDashboard';
import DistrictMagistrateNotifications from './components/DistrictMagistrateNotifications';
import DistrictMagistrateProfile from './components/DistrictMagistrateProfile';

import MobileNavigation from './components/MobileNavigation';
import FloatingActionButton from './components/FloatingActionButton';
import { PWAInstaller } from './components/PWAInstaller';
import ErrorBoundary from './components/ErrorBoundary';
import MobileViewport from './components/MobileViewport';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  authType: 'aadhaar' | 'pan';
  authNumber: string;
  role?: 'citizen' | 'field-worker' | 'department-head' | 'district-magistrate';
  department?: string;
  address?: string;
};

export type Report = {
  id: string;
  image: string;
  description: string;
  category: string;
  location: string;
  submittedAt: Date;
  status: 'pending' | 'in-progress' | 'resolved';
  assignedWorker?: string;
  assignedDepartment?: string;
  citizenName?: string;
  citizenPhone?: string;
  proofImage?: string;
  priority?: 'low' | 'medium' | 'high';
  estimatedResolution?: Date;
  geotag?: {
    latitude: number;
    longitude: number;
    accuracy?: number;
    address?: string;
    capturedBy: string;
    capturedByPhone: string;
    capturedAt: Date;
    deviceInfo?: string;
  };
  statusHistory?: Array<{
    status: string;
    timestamp: Date;
    updatedBy: string;
    notes?: string;
  }>;
};

// Enhanced category to department mapping
const categoryToDepartmentMapping: Record<string, string> = {
  'कचरा और गंदगी': 'Public Works',
  'Garbage & Waste': 'Public Works',
  'ट्रैफिक और सड़क': 'Public Works', 
  'Traffic & Roads': 'Public Works',
  'प्रदूषण': 'Environment',
  'Pollution': 'Environment',
  'नालियां और सीवर': 'Public Works',
  'Drainage & Sewage': 'Public Works',
  'सार्वजनिक स्थान': 'Public Works',
  'Public Spaces': 'Public Works',
  'आवास और झुग्गियां': 'Urban Development',
  'Housing & Slums': 'Urban Development',
  'पानी की समस्या': 'Water Works',
  'Water Issues': 'Water Works',
  'बिजली की समस्या': 'Electricity',
  'Electricity Issues': 'Electricity',
  'शिक्षा': 'Education',
  'Education': 'Education',
  'स्वास्थ्य': 'Health',
  'Health': 'Health',
  'अन्य समस्याएं': 'General Administration',
  'Other Issues': 'General Administration'
};

// Mock data with better connectivity - Enhanced for comprehensive testing
const mockReports: Report[] = [
  {
    id: 'report-001',
    image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2RkZGRkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjOTk5OTk5IiBkeT0iLjNlbSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+R2FyYmFnZSBJc3N1ZTwvdGV4dD48L3N2Zz4=',
    description: 'सड़क पर कूड़ा फैला हुआ है और बदबू आ रही है',
    category: 'कचरा और गंदगी / Garbage & Waste',
    location: 'Mall Road, Kanpur (GPS: 26.4499, 80.3319)',
    submittedAt: new Date('2024-01-15T10:30:00'),
    status: 'pending',
    citizenName: 'राम कुमार',
    citizenPhone: '9876543210',
    assignedDepartment: 'Public Works',
    priority: 'high',
    geotag: {
      latitude: 26.4499,
      longitude: 80.3319,
      accuracy: 8,
      address: 'Mall Road, Kanpur',
      capturedBy: 'राम कुमार',
      capturedByPhone: '9876543210',
      capturedAt: new Date('2024-01-15T10:30:00'),
      deviceInfo: 'VIKSIT KANPUR Mobile App'
    },
    statusHistory: [{
      status: 'pending',
      timestamp: new Date('2024-01-15T10:30:00'),
      updatedBy: 'System',
      notes: 'शिकायत प्राप्त हुई और Public Works विभाग को भेजी गई'
    }]
  },
  {
    id: 'report-002',
    image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2RkZGRkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjOTk5OTk5IiBkeT0iLjNlbSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Um9hZCBEYW1hZ2U8L3RleHQ+PC9zdmc+',
    description: 'सड़क में बड़े गड्ढे हैं जो दुर्घटना का कारण बन सकते हैं',
    category: 'ट्रैफिक और सड़क / Traffic & Roads',
    location: 'Civil Lines, Kanpur (GPS: 26.4648, 80.3318)', 
    submittedAt: new Date('2024-01-14T14:20:00'),
    status: 'in-progress',
    citizenName: 'सुनीता शर्मा',
    citizenPhone: '9876543211',
    assignedWorker: 'worker1',
    assignedDepartment: 'Public Works',
    priority: 'medium',
    geotag: {
      latitude: 26.4648,
      longitude: 80.3318,
      accuracy: 12,
      address: 'Civil Lines, Kanpur',
      capturedBy: 'सुनीता शर्मा',
      capturedByPhone: '9876543211',
      capturedAt: new Date('2024-01-14T14:20:00'),
      deviceInfo: 'VIKSIT KANPUR Mobile App'
    },
    statusHistory: [
      {
        status: 'pending',
        timestamp: new Date('2024-01-14T14:20:00'),
        updatedBy: 'System',
        notes: 'शिकायत प्राप्त हुई'
      },
      {
        status: 'in-progress',
        timestamp: new Date('2024-01-15T09:15:00'),
        updatedBy: 'राजेश कुमार (Dept Head)',
        notes: 'विकास यादव को कार्य सौंपा गया'
      }
    ]
  },
  {
    id: 'report-003',
    image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2RkZGRkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjOTk5OTk5IiBkeT0iLjNlbSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+RHJhaW5hZ2U8L3RleHQ+PC9zdmc+',
    description: 'नालियां बंद हैं और बारिश का पानी जमा हो रहा है',
    category: 'नालियां और सीवर / Drainage & Sewage',
    location: 'Swaroop Nagar, Kanpur (GPS: 26.4721, 80.3431)',
    submittedAt: new Date('2024-01-12T16:45:00'),
    status: 'resolved',
    citizenName: 'अजय गुप्ता',
    citizenPhone: '9876543212',
    assignedWorker: 'worker1',
    assignedDepartment: 'Public Works',
    priority: 'high',
    geotag: {
      latitude: 26.4721,
      longitude: 80.3431,
      accuracy: 15,
      address: 'Swaroop Nagar, Kanpur',
      capturedBy: 'अजय गुप्ता',
      capturedByPhone: '9876543212',
      capturedAt: new Date('2024-01-12T16:45:00'),
      deviceInfo: 'VIKSIT KANPUR Mobile App'
    },
    proofImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzRmYzNmNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjZmZmZmZmIiBkeT0iLjNlbSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Q29tcGxldGVkPC90ZXh0Pjwvc3ZnPg==',
    statusHistory: [
      {
        status: 'pending',
        timestamp: new Date('2024-01-12T16:45:00'),
        updatedBy: 'System',
        notes: 'शिकायत प्राप्त हुई'
      },
      {
        status: 'in-progress',
        timestamp: new Date('2024-01-13T10:30:00'),
        updatedBy: 'राजेश कुमार (Dept Head)',
        notes: 'विकास यादव को भेजा गया'
      },
      {
        status: 'resolved',
        timestamp: new Date('2024-01-14T15:20:00'),
        updatedBy: 'विकास यादव (Field Worker)',
        notes: 'नाली की सफाई पूरी, प्रमाण फोटो अपलोड की गई'
      }
    ]
  },
  {
    id: 'report-004',
    image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2RkZGRkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjOTk5OTk5IiBkeT0iLjNlbSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+V2F0ZXIgSXNzdWU8L3RleHQ+PC9zdmc+',
    description: 'पानी की आपूर्ति पिछले 3 दिनों से बंद है',
    category: 'पानी की समस्या / Water Issues',
    location: 'Govind Nagar, Kanpur (GPS: 26.4889, 80.3167)',
    submittedAt: new Date('2024-01-13T08:15:00'),
    status: 'pending',
    citizenName: 'मोहन शर्मा',
    citizenPhone: '9876543214',
    assignedDepartment: 'Water Works',
    priority: 'high',
    geotag: {
      latitude: 26.4889,
      longitude: 80.3167,
      accuracy: 10,
      address: 'Govind Nagar, Kanpur',
      capturedBy: 'मोहन शर्मा',
      capturedByPhone: '9876543214',
      capturedAt: new Date('2024-01-13T08:15:00'),
      deviceInfo: 'VIKSIT KANPUR Mobile App'
    },
    statusHistory: [{
      status: 'pending',
      timestamp: new Date('2024-01-13T08:15:00'),
      updatedBy: 'System',
      notes: 'शिकायत प्राप्त हुई और Water Works विभाग को भेजी गई'
    }]
  },
  {
    id: 'report-005',
    image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2RkZGRkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjOTk5OTk5IiBkeT0iLjNlbSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+RWxlY3RyaWNpdHk8L3RleHQ+PC9zdmc+',
    description: 'स्ट्रीट लाइट काम नहीं कर रही, रात में अंधेरा रहता है',
    category: 'बिजली की समस्या / Electricity Issues',
    location: 'Kalyanpur, Kanpur (GPS: 26.5125, 80.2392)',
    submittedAt: new Date('2024-01-16T19:30:00'),
    status: 'in-progress',
    citizenName: 'प्रिया वर्मा',
    citizenPhone: '9876543213',
    assignedWorker: 'worker3',
    assignedDepartment: 'Electricity',
    priority: 'medium',
    geotag: {
      latitude: 26.5125,
      longitude: 80.2392,
      accuracy: 18,
      address: 'Kalyanpur, Kanpur',
      capturedBy: 'प्रिया वर्मा',
      capturedByPhone: '9876543213',
      capturedAt: new Date('2024-01-16T19:30:00'),
      deviceInfo: 'VIKSIT KANPUR Mobile App'
    },
    statusHistory: [
      {
        status: 'pending',
        timestamp: new Date('2024-01-16T19:30:00'),
        updatedBy: 'System',
        notes: 'शिकायत प्राप्त हुई'
      },
      {
        status: 'in-progress',
        timestamp: new Date('2024-01-17T10:00:00'),
        updatedBy: 'अमित पटेल (Dept Head)',
        notes: 'इलेक्ट्रिशियन भेजा गया'
      }
    ]
  }
];

// Enhanced users with proper department assignments
const mockUsers: User[] = [
  {
    id: 'user1',
    name: 'राम कुमार',
    email: 'ram.kumar@example.com',
    phone: '9876543210',
    authType: 'aadhaar',
    authNumber: '123456789012',
    role: 'citizen',
    address: 'Mall Road, Kanpur'
  },
  
  // District Magistrate
  {
    id: 'admin1',
    name: 'डॉ. प्रिया शर्मा',
    email: 'priya.sharma@kanpur.gov.in',
    phone: '9876543213',
    authType: 'aadhaar',
    authNumber: '123456789013',
    role: 'district-magistrate',
    department: 'District Administration'
  },
  
  // Department Heads
  {
    id: 'depthead1',
    name: 'राजेश कुमार',
    email: 'rajesh.kumar@kanpur.gov.in',
    phone: '9876543215',
    authType: 'aadhaar',
    authNumber: '123456789015',
    role: 'department-head',
    department: 'Public Works'
  },
  {
    id: 'depthead2',
    name: 'सुनीता गुप्ता',
    email: 'sunita.gupta@kanpur.gov.in',
    phone: '9876543217',
    authType: 'aadhaar',
    authNumber: '123456789017',
    role: 'department-head',
    department: 'Water Works'
  },
  {
    id: 'depthead3',
    name: 'अमित पटेल',
    email: 'amit.patel@kanpur.gov.in',
    phone: '9876543219',
    authType: 'aadhaar',
    authNumber: '123456789019',
    role: 'department-head',
    department: 'Electricity'
  },
  
  // Field Workers
  {
    id: 'worker1',
    name: 'विकास यादव',
    email: 'vikas.yadav@kanpur.gov.in',
    phone: '9876543214',
    authType: 'aadhaar',
    authNumber: '123456789014',
    role: 'field-worker',
    department: 'Public Works'
  },
  {
    id: 'worker2',
    name: 'रामेश सिंह',
    email: 'ramesh.singh@kanpur.gov.in',
    phone: '9876543216',
    authType: 'aadhaar',
    authNumber: '123456789016',
    role: 'field-worker',
    department: 'Water Works'
  },
  {
    id: 'worker3',
    name: 'संजय कुमार',
    email: 'sanjay.kumar@kanpur.gov.in',
    phone: '9876543218',
    authType: 'aadhaar',
    authNumber: '123456789018',
    role: 'field-worker',
    department: 'Electricity'
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'register' | 'dashboard' | 'history' | 'map' | 'profile' | 'admin-login' | 'admin-dashboard' | 'admin-complaints' | 'admin-departments' | 'admin-workers' | 'admin-map' | 'admin-analytics' | 'admin-reports' | 'admin-notifications' | 'admin-settings' | 'field-worker-dashboard' | 'field-worker-notifications' | 'field-worker-profile' | 'department-head-dashboard' | 'department-head-notifications' | 'department-head-profile' | 'district-magistrate-notifications' | 'district-magistrate-profile'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<'hindi' | 'english'>('hindi');
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [allUsers, setAllUsers] = useState<User[]>(mockUsers);
  const [isLoading, setIsLoading] = useState(false);
  const [appInitialized, setAppInitialized] = useState(false);

  // App initialization - Simplified and optimized
  useEffect(() => {
    // Initialize app immediately to prevent timeouts
    setAppInitialized(true);
    
    // Optional service worker registration (non-blocking)
    const registerServiceWorker = () => {
      const isDev = window.location.hostname === 'localhost' || 
                    window.location.hostname.includes('figma') ||
                    window.location.hostname.includes('preview');
      
      if (!isDev && 'serviceWorker' in navigator) {
        // Register in background without blocking app initialization
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('SW registered:', registration.scope);
          })
          .catch(error => {
            console.warn('SW registration failed:', error);
          });
      }
    };
    
    // Register SW after a short delay to not block initial render
    const timeoutId = setTimeout(registerServiceWorker, 100);
    return () => clearTimeout(timeoutId);
  }, []);

  // Enhanced login function
  const handleLogin = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      
      // Reduced delay for better UX
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Mock validation - accept any email/password combination
      if (email && password) {
        const mockUser: User = {
          id: 'user-' + Date.now(),
          name: language === 'hindi' ? 'राम कुमार' : 'Ram Kumar',
          email: email,
          phone: '9876543210',
          authType: 'aadhaar',
          authNumber: '123456789012',
          role: 'citizen',
          address: language === 'hindi' ? 'कानपुर, उत्तर प्रदेश' : 'Kanpur, UP'
        };
        
        setUser(mockUser);
        setCurrentPage('dashboard');
        toast.success(language === 'hindi' ? 'सफलतापूर्वक लॉगिन हो गए!' : 'Successfully logged in!');
      } else {
        toast.error(language === 'hindi' ? 'कृपया ईमेल और पासवर्ड दर्ज करें' : 'Please enter email and password');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error(language === 'hindi' ? 'लॉगिन में त्रुटि' : 'Login error');
    } finally {
      setIsLoading(false);
    }
  };

  // Enhanced admin login function
  const handleAdminLogin = async (email: string, password: string, role: string, department?: string) => {
    try {
      setIsLoading(true);
      
      // Reduced delay for better UX
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Mock validation - accept any email/password combination
      if (email && password) {
        const adminUser: User = {
          id: 'admin-' + Date.now(),
          name: role === 'district-magistrate' 
            ? (language === 'hindi' ? 'डॉ. प्रिया शर्मा' : 'Dr. Priya Sharma')
            : role === 'field-worker' 
            ? (language === 'hindi' ? 'विकास यादव' : 'Vikas Yadav')
            : (language === 'hindi' ? 'राजेश कुमार' : 'Rajesh Kumar'),
          email: email,
          phone: '9876543213',
          authType: 'aadhaar',
          authNumber: '123456789013',
          role: role as any,
          department: department || (language === 'hindi' ? 'सामान्य प्रशासन' : 'General Administration')
        };
        
        setUser(adminUser);
        
        // Enhanced routing based on role
        if (role === 'field-worker') {
          setCurrentPage('field-worker-dashboard');
        } else if (role === 'department-head') {
          setCurrentPage('department-head-dashboard');
        } else if (role === 'district-magistrate') {
          setCurrentPage('admin-dashboard');
        } else {
          setCurrentPage('admin-dashboard');
        }
        
        toast.success(language === 'hindi' 
          ? `स्वागत ${adminUser.name}!` 
          : `Welcome ${adminUser.name}!`);
      } else {
        toast.error(language === 'hindi' ? 'कृपया सभी फ़ील्ड भरें' : 'Please fill all fields');
      }
    } catch (error) {
      console.error('Admin login error:', error);
      toast.error(language === 'hindi' ? 'एडमिन लॉगिन में त्रुटि' : 'Admin login error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (userData: Omit<User, 'id'> & { password: string }) => {
    try {
      setIsLoading(true);
      
      // Reduced delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock validation
      if (userData.name && userData.email && userData.phone && userData.authNumber) {
        const newUser: User = {
          id: 'user-' + Date.now(),
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          authType: userData.authType,
          authNumber: userData.authNumber,
          role: 'citizen',
          address: userData.address
        };
        
        setUser(newUser);
        setCurrentPage('dashboard');
        toast.success(language === 'hindi' ? 'सफलतापूर्वक पंजीकरण हो गया!' : 'Successfully registered!');
      } else {
        toast.error(language === 'hindi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें' : 'Please fill all required fields');
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error(language === 'hindi' ? 'पंजीकरण में त्रुटि' : 'Registration error');
    } finally {
      setIsLoading(false);
    }
  };

  // Enhanced report submission with automatic department assignment
  const handleSubmitReport = async (report: Omit<Report, 'id' | 'submittedAt' | 'status'>, imageFile?: File) => {
    try {
      if (!user) {
        throw new Error('User is required');
      }

      setIsLoading(true);
      
      // Convert image file to base64 for persistent storage
      let imageDataUrl = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2RkZGRkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjOTk5OTk5IiBkeT0iLjNlbSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+TmV3IFJlcG9ydDwvdGV4dD48L3N2Zz4=';
      
      if (imageFile) {
        // Convert uploaded file to base64 for persistent display
        imageDataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (event) => {
            const result = event.target?.result as string;
            if (result) {
              resolve(result);
            } else {
              reject(new Error('Failed to convert image to base64'));
            }
          };
          reader.onerror = () => reject(new Error('FileReader error'));
          reader.readAsDataURL(imageFile);
        });
      }
      
      // Reduced delay for better UX  
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Enhanced department assignment based on category
      const assignedDepartment = categoryToDepartmentMapping[report.category] || 'General Administration';
      
      // Determine priority based on keywords and category
      let priority: 'low' | 'medium' | 'high' = 'medium';
      const urgentKeywords = ['आपातकाल', 'emergency', 'तत्काल', 'urgent', 'दुर्घटना', 'accident', 'बंद', 'stopped', 'leak'];
      const highPriorityCategories = ['पानी की समस्या', 'Water Issues', 'बिजली की समस्या', 'Electricity Issues'];
      
      if (urgentKeywords.some(keyword => 
        report.description.toLowerCase().includes(keyword.toLowerCase()) ||
        report.category.toLowerCase().includes(keyword.toLowerCase())
      ) || highPriorityCategories.includes(report.category)) {
        priority = 'high';
      }
      
      // Create simulated geotag for the report
      const simulatedGeotag = {
        latitude: 26.4499 + (Math.random() - 0.5) * 0.1, // Random location near Kanpur
        longitude: 80.3319 + (Math.random() - 0.5) * 0.1,
        accuracy: Math.floor(Math.random() * 20) + 5, // 5-25 meter accuracy
        address: report.location,
        capturedBy: user?.name || 'Unknown',
        capturedByPhone: user?.phone || 'N/A',
        capturedAt: new Date(),
        deviceInfo: 'VIKSIT KANPUR Mobile App'
      };

      // Create a new report with enhanced data and persistent image
      const newReport: Report = {
        ...report,
        id: 'report-' + Date.now(),
        image: imageDataUrl,
        location: report.location,
        submittedAt: new Date(),
        status: 'pending',
        citizenName: user?.name,
        citizenPhone: user?.phone,
        assignedDepartment: assignedDepartment,
        priority: priority,
        geotag: simulatedGeotag,
        statusHistory: [{
          status: 'pending',
          timestamp: new Date(),
          updatedBy: 'System',
          notes: language === 'hindi' 
            ? `शिकायत प्राप्त हुई और ${assignedDepartment} विभाग को भेजी गई`
            : `Complaint received and assigned to ${assignedDepartment} department`
        }]
      };
      
      setReports(prev => [newReport, ...prev]);
      
      // Show enhanced success message
      toast.success(
        language === 'hindi' 
          ? `शिकायत सफलतापूर्वक दर्ज की गई! ${assignedDepartment} विभाग को भेजी गई है।`
          : `Complaint submitted successfully! Assigned to ${assignedDepartment} department.`
      );
      
      // Simulate real-time notification to relevant department heads and district magistrate
      setTimeout(() => {
        toast.info(
          language === 'hindi'
            ? `${assignedDepartment} विभाग को सूचना भेजी गई`
            : `${assignedDepartment} department has been notified`
        );
      }, 1500);
      
    } catch (error) {
      console.error('Submit error:', error);
      toast.error(language === 'hindi' ? 'शिकायत दर्ज करने में त्रुटि' : 'Error submitting complaint');
    } finally {
      setIsLoading(false);
    }
  };

  // Enhanced report update function with proper status tracking
  const handleUpdateReport = (reportId: string, updates: Partial<Report>) => {
    setReports(prev => prev.map(report => 
      report.id === reportId ? { 
        ...report, 
        ...updates,
        statusHistory: updates.status ? [
          ...(report.statusHistory || []),
          {
            status: updates.status,
            timestamp: new Date(),
            updatedBy: user?.name || 'System',
            notes: language === 'hindi' 
              ? `स्थिति अपडेट: ${
                  updates.status === 'resolved' ? 'हल हो गया' :
                  updates.status === 'in-progress' ? 'प्रगति में' : 'लंबित'
                }` 
              : `Status updated: ${updates.status}`
          }
        ] : report.statusHistory
      } : report
    ));
    
    // Enhanced success message
    const statusMessage = updates.status === 'resolved' 
      ? (language === 'hindi' ? 'शिकायत हल हो गई!' : 'Complaint resolved!')
      : updates.status === 'in-progress'
      ? (language === 'hindi' ? 'कार्य प्रगति में है!' : 'Work in progress!')
      : (language === 'hindi' ? 'शिकायत अपडेट की गई!' : 'Complaint updated!');
    
    toast.success(statusMessage);
  };

  // Enhanced worker assignment function
  const handleAssignWorker = (reportId: string, workerId: string) => {
    const worker = allUsers.find(u => u.id === workerId);
    const report = reports.find(r => r.id === reportId);
    
    if (worker && report) {
      handleUpdateReport(reportId, { 
        assignedWorker: workerId,
        assignedDepartment: worker.department,
        status: 'in-progress'
      });
      
      toast.success(
        language === 'hindi' 
          ? `${worker.name} को कार्य सौंपा गया!` 
          : `Task assigned to ${worker.name}!`
      );
      
      // Simulate notification to worker
      setTimeout(() => {
        toast.info(
          language === 'hindi'
            ? `कार्यकर्ता को सूचना भेजी गई`
            : `Worker has been notified`
        );
      }, 1000);
    }
  };

  const handleUpdateProfile = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
      toast.success(language === 'hindi' ? 'प्रोफाइल अपडेट की गई!' : 'Profile updated!');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
    toast.success(language === 'hindi' ? 'सफलतापूर्वक लॉगआउट हो गए!' : 'Successfully logged out!');
  };

  // Show loading screen while app initializes - simplified
  if (!appInitialized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-green-100 flex items-center justify-center">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-3 h-6 bg-orange-500 rounded-sm"></div>
            <div className="w-3 h-6 bg-white border border-gray-300 rounded-sm"></div>
            <div className="w-3 h-6 bg-green-600 rounded-sm"></div>
          </div>
          <h2 className="text-xl font-bold text-orange-600 mb-2">VIKSIT KANPUR</h2>
          <p className="text-gray-600">{language === 'hindi' ? 'लोड हो रहा है...' : 'Loading...'}</p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      {/* Mobile Viewport Handler */}
      <MobileViewport />
      
      {/* Mobile Viewport Setup */}
      <div 
        className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-green-100 overflow-x-hidden"
        style={{
          width: '100vw',
          maxWidth: '100%',
          WebkitTextSizeAdjust: '100%',
          textSizeAdjust: '100%',
          WebkitTapHighlightColor: 'transparent'
        }}
      >
        {/* Enhanced Responsive Meta Handler */}
        <style>{`
          /* Prevent zoom on inputs and ensure proper viewport */
          @viewport {
            width: device-width;
            initial-scale: 1;
            maximum-scale: 1;
            user-scalable: no;
          }
          
          /* Font size adjustments */
          @media (max-width: 640px) {
            html {
              font-size: 14px;
            }
            body {
              -webkit-text-size-adjust: 100%;
              text-size-adjust: 100%;
            }
            input, textarea, select {
              font-size: 16px !important; /* Prevent zoom on iOS */
            }
          }
          
          @media (min-width: 641px) and (max-width: 1024px) {
            html {
              font-size: 15px;
            }
          }
          
          @media (min-width: 1025px) {
            html {
              font-size: 16px;
            }
          }
          
          /* Touch improvements */
          * {
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
          }
          
          /* Smooth scrolling for mobile */
          html {
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
          }
          
          /* Prevent horizontal overflow */
          body, html {
            overflow-x: hidden;
            width: 100%;
          }
        `}</style>
        <AnimatePresence mode="wait">
        {currentPage === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full min-h-screen"
          >
            <SafeComponent language={language}>
              <div className="w-full min-h-screen px-4 sm:px-6 lg:px-8">
                <LoginPage 
                  onLogin={handleLogin}
                  onSwitchToRegister={() => setCurrentPage('register')}
                  onSwitchToAdminLogin={() => setCurrentPage('admin-login')}
                  language={language}
                  onLanguageChange={setLanguage}
                />
              </div>
            </SafeComponent>
          </motion.div>
        )}
        
        {currentPage === 'register' && (
          <motion.div
            key="register"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full min-h-screen"
          >
            <div className="w-full min-h-screen px-4 sm:px-6 lg:px-8">
              <RegistrationPage 
                onRegister={handleRegister}
                onSwitchToLogin={() => setCurrentPage('login')}
                language={language}
                onLanguageChange={setLanguage}
              />
            </div>
          </motion.div>
        )}
        
        {currentPage === 'dashboard' && user && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full min-h-screen"
          >
            <div className="w-full min-h-screen">
              {/* Responsive Dashboard - Mobile vs Desktop */}
              <div className="block sm:hidden">
                <MobileDashboard 
                  user={user}
                  onSubmitReport={handleSubmitReport}
                  onViewHistory={() => setCurrentPage('history')}
                  onViewProfile={() => setCurrentPage('profile')}
                  onLogout={handleLogout}
                  language={language}
                  onLanguageChange={setLanguage}
                />
              </div>
              <div className="hidden sm:block">
                <Dashboard 
                  user={user}
                  onSubmitReport={handleSubmitReport}
                  onViewHistory={() => setCurrentPage('history')}
                  onViewProfile={() => setCurrentPage('profile')}
                  onLogout={handleLogout}
                  language={language}
                  onLanguageChange={setLanguage}
                />
              </div>
            </div>
          </motion.div>
        )}
        
        {currentPage === 'history' && user && (
          <motion.div
            key="history"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full min-h-screen"
          >
            <div className="w-full min-h-screen container-responsive">
              <HistoryPage 
                reports={reports}
                onBackToDashboard={() => setCurrentPage('dashboard')}
                onLogout={handleLogout}
                language={language}
              />
            </div>
          </motion.div>
        )}
        
        {currentPage === 'map' && user && (
          <motion.div
            key="map"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full min-h-screen"
          >
            <div className="w-full min-h-screen">
              <MapPage 
                reports={reports}
                allUsers={allUsers}
                onBackToDashboard={() => setCurrentPage('dashboard')}
                onLogout={handleLogout}
                language={language}
              />
            </div>
          </motion.div>
        )}

        {currentPage === 'profile' && user && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full min-h-screen"
          >
            <div className="w-full min-h-screen px-4 sm:px-6 lg:px-8">
              <ProfilePage 
                user={user}
                onBackToDashboard={() => setCurrentPage('dashboard')}
                onLogout={handleLogout}
                onUpdateProfile={handleUpdateProfile}
                language={language}
                onLanguageChange={setLanguage}
              />
            </div>
          </motion.div>
        )}

        {currentPage === 'admin-login' && (
          <motion.div
            key="admin-login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full min-h-screen"
          >
            <div className="w-full min-h-screen px-4 sm:px-6 lg:px-8">
              <AdminLoginPage 
                onLogin={handleAdminLogin}
                onSwitchToCitizenLogin={() => setCurrentPage('login')}
                language={language}
                onLanguageChange={setLanguage}
              />
            </div>
          </motion.div>
        )}

        {currentPage === 'admin-dashboard' && user && user.role === 'district-magistrate' && (
          <motion.div
            key="admin-dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <DistrictMagistrateDashboard 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'admin-dashboard' && user && user.role !== 'citizen' && user.role !== 'district-magistrate' && (
          <motion.div
            key="admin-dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <AdminDashboard 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'admin-complaints' && user && user.role !== 'citizen' && (
          <motion.div
            key="admin-complaints"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <AdminComplaints 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              onAssignWorker={handleAssignWorker}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'admin-departments' && user && user.role !== 'citizen' && (
          <motion.div
            key="admin-departments"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <AdminDepartments 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'admin-workers' && user && user.role !== 'citizen' && (
          <motion.div
            key="admin-workers"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <React.Suspense fallback={<LoadingSpinner language={language} />}>
              <AdminWorkers 
                user={user}
                reports={reports}
                allUsers={allUsers}
                onNavigate={setCurrentPage}
                onLogout={handleLogout}
                onUpdateReport={handleUpdateReport}
                language={language}
                onLanguageChange={setLanguage}
              />
            </React.Suspense>
          </motion.div>
        )}

        {currentPage === 'admin-map' && user && user.role !== 'citizen' && (
          <motion.div
            key="admin-map"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <React.Suspense fallback={<LoadingSpinner language={language} />}>
              <AdminMapView 
                user={user}
                reports={reports}
                allUsers={allUsers}
                onNavigate={setCurrentPage}
                onLogout={handleLogout}
                onUpdateReport={handleUpdateReport}
                language={language}
                onLanguageChange={setLanguage}
              />
            </React.Suspense>
          </motion.div>
        )}

        {currentPage === 'admin-reports' && user && user.role !== 'citizen' && (
          <motion.div
            key="admin-reports"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <React.Suspense fallback={<LoadingSpinner language={language} />}>
              <AdminReports 
                user={user}
                reports={reports}
                allUsers={allUsers}
                onNavigate={setCurrentPage}
                onLogout={handleLogout}
                onUpdateReport={handleUpdateReport}
                language={language}
                onLanguageChange={setLanguage}
              />
            </React.Suspense>
          </motion.div>
        )}

        {currentPage === 'admin-analytics' && user && user.role !== 'citizen' && (
          <motion.div
            key="admin-analytics"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <React.Suspense fallback={<LoadingSpinner language={language} />}>
              <AdminAnalytics 
                user={user}
                reports={reports}
                allUsers={allUsers}
                onNavigate={setCurrentPage}
                onLogout={handleLogout}
                onUpdateReport={handleUpdateReport}
                language={language}
                onLanguageChange={setLanguage}
              />
            </React.Suspense>
          </motion.div>
        )}

        {currentPage === 'admin-notifications' && user && user.role !== 'citizen' && (
          <motion.div
            key="admin-notifications"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <AdminNotifications 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'admin-settings' && user && user.role !== 'citizen' && (
          <motion.div
            key="admin-settings"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <AdminSettings 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'field-worker-dashboard' && user && user.role === 'field-worker' && (
          <motion.div
            key="field-worker-dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <FieldWorkerDashboard 
              user={user}
              reports={reports}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'field-worker-notifications' && user && user.role === 'field-worker' && (
          <motion.div
            key="field-worker-notifications"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <FieldWorkerNotifications 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'field-worker-profile' && user && user.role === 'field-worker' && (
          <motion.div
            key="field-worker-profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <FieldWorkerProfile 
              user={user}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateProfile={handleUpdateProfile}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'department-head-dashboard' && user && user.role === 'department-head' && (
          <motion.div
            key="department-head-dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <DepartmentHeadDashboard 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'department-head-notifications' && user && user.role === 'department-head' && (
          <motion.div
            key="department-head-notifications"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <DepartmentHeadNotifications 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'department-head-profile' && user && user.role === 'department-head' && (
          <motion.div
            key="department-head-profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <DepartmentHeadProfile 
              user={user}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateProfile={handleUpdateProfile}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'district-magistrate-notifications' && user && user.role === 'district-magistrate' && (
          <motion.div
            key="district-magistrate-notifications"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <DistrictMagistrateNotifications 
              user={user}
              reports={reports}
              allUsers={allUsers}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateReport={handleUpdateReport}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

        {currentPage === 'district-magistrate-profile' && user && user.role === 'district-magistrate' && (
          <motion.div
            key="district-magistrate-profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <DistrictMagistrateProfile 
              user={user}
              onNavigate={setCurrentPage}
              onLogout={handleLogout}
              onUpdateProfile={handleUpdateProfile}
              language={language}
              onLanguageChange={setLanguage}
            />
          </motion.div>
        )}

      </AnimatePresence>
      
      {/* Responsive Mobile Navigation for authenticated citizens */}
      {user && user.role === 'citizen' && (currentPage === 'dashboard' || currentPage === 'history') && (
        <div className="sm:hidden">
          <MobileNavigation
            currentPage={currentPage}
            onNavigate={(page) => setCurrentPage(page)}
            language={language}
            user={user}
            onViewProfile={() => setCurrentPage('profile')}
            onLogout={handleLogout}
          />
        </div>
      )}
      
      {/* Responsive Floating Action Button for citizens */}
      {user && user.role === 'citizen' && currentPage === 'history' && (
        <div className="sm:hidden">
          <FloatingActionButton
            currentPage={currentPage}
            onNewReport={() => setCurrentPage('dashboard')}
          />
        </div>
      )}
      
      {/* PWA Installer - Only in production */}
      {window.location.hostname !== 'localhost' && 
       !window.location.hostname.includes('figma') &&
       !window.location.hostname.includes('preview') && appInitialized && <PWAInstaller />}
      
        <Toaster />
      </div>
    </ErrorBoundary>
  );
}