import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Upload, 
  Camera, 
  MapPin, 
  User, 
  LogOut, 
  History, 
  Send,
  X,
  CheckCircle,
  Navigation
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { User as UserType, Report } from '../App';
import LanguageToggle from './LanguageToggle';
import UniversalImageUpload from './UniversalImageUpload';
import { getTranslations, Language } from '../utils/translations';


interface DashboardProps {
  user: UserType;
  onSubmitReport: (report: Omit<Report, 'id' | 'submittedAt' | 'status'>, imageFile?: File) => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  onLogout: () => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export default function Dashboard({ user, onSubmitReport, onViewHistory, onViewProfile, onLogout, language, onLanguageChange }: DashboardProps) {
  const [reportData, setReportData] = useState({
    image: '',
    description: '',
    category: '',
    location: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    customProblem: ''
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isLocationAvailable, setIsLocationAvailable] = useState(() => {
    // Check if we're in an environment where geolocation is likely blocked
    const isBlockedEnvironment = 
      window.location.hostname.includes('figma') ||
      window.location.hostname.includes('preview') ||
      window.location.hostname.includes('sandbox') ||
      !navigator.geolocation;
    
    return !isBlockedEnvironment;
  });
  
  const t = getTranslations(language);

  const categories = [
    t.categories.garbageWaste,
    t.categories.trafficRoads,
    t.categories.pollution,
    t.categories.drainageSewage,
    t.categories.publicSpaces,
    t.categories.housingSlums,
    t.categories.waterIssues,
    t.categories.electricityIssues,
    t.categories.education,
    t.categories.health,
    t.categories.otherIssues,
    t.categories.otherProblem
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    console.log('📸 File selected:', file);
    
    if (file) {
      // Validate file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        toast.error(language === 'hindi' ? 'फाइल का साइज़ 10MB से कम होना चाहिए' : 'File size should be less than 10MB');
        return;
      }
      
      // Validate file type - Only JPG, PNG, GIF allowed
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type.toLowerCase())) {
        toast.error(language === 'hindi' ? 'कृपया केवल JPG, PNG या GIF फाइल अपलोड करें' : 'Please upload only JPG, PNG or GIF files');
        return;
      }
      
      console.log('✅ File validation passed, processing...');
      
      // Store the file object for API submission
      setImageFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (event) => {
        console.log('🔄 FileReader onload triggered');
        const result = event.target?.result as string;
        console.log('🎯 Image data URL created, length:', result?.length);
        
        if (result) {
          setImagePreview(result);
          setReportData(prev => ({ ...prev, image: result }));
          console.log('✨ Image preview set successfully');
          
          // Show success message
          toast.success(language === 'hindi' ? '🎉 तस्वीर सफलतापूर्वक अपलोड की गई!' : '🎉 Image uploaded successfully!');
        }
      };
      
      reader.onerror = (error) => {
        console.error('❌ FileReader error:', error);
        toast.error(language === 'hindi' ? 'तस्वीर लोड करने में त्रुटि' : 'Error loading image');
      };
      
      reader.readAsDataURL(file);
    } else {
      console.log('❌ No file selected');
    }
  };

  // Handle clicking anywhere in the upload area
  const handleUploadAreaClick = () => {
    const fileInput = document.getElementById('image-upload') as HTMLInputElement;
    fileInput?.click();
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setReportData(prev => ({ ...prev, image: '' }));
    setImageFile(null);
    // Reset the file input
    const fileInput = document.getElementById('image-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
    toast.info(language === 'hindi' ? 'तस्वीर हटा दी गई' : 'Image removed');
  };

  const getCurrentLocation = () => {
    // Check environment and availability first
    if (!isLocationAvailable) {
      // Provide mock location directly for blocked environments
      const mockLocations = [
        'Mall Road, Kanpur',
        'Civil Lines, Kanpur',
        'Swaroop Nagar, Kanpur',
        'Govind Nagar, Kanpur',
        'Kalyanpur, Kanpur'
      ];
      const randomLocation = mockLocations[Math.floor(Math.random() * mockLocations.length)];
      
      setReportData(prev => ({ ...prev, location: randomLocation }));
      toast.info(language === 'hindi' 
        ? `सुझाया गया स्थान: ${randomLocation}. आप इसे बदल सकते हैं।`
        : `Suggested location: ${randomLocation}. You can modify this.`);
      return;
    }

    // Enhanced geolocation feature detection
    if (!navigator.geolocation) {
      setIsLocationAvailable(false);
      toast.error(language === 'hindi' ? 'आपका डिवाइस जीपीएस सपोर्ट नहीं करता' : 'Your device does not support GPS');
      return;
    }

    // Check if already getting location
    if (isGettingLocation) {
      return;
    }

    setIsGettingLocation(true);
    toast.info(language === 'hindi' ? 'स्थान की जानकारी प्राप्त की जा रही है...' : 'Getting your location...');

    // Add timeout wrapper for additional safety
    const timeoutId = setTimeout(() => {
      setIsGettingLocation(false);
      toast.error(language === 'hindi' ? 'स्थान प्राप्त करने में समय अधिक लगा' : 'Location request timed out');
    }, 10000); // 10 second backup timeout

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        clearTimeout(timeoutId); // Clear the backup timeout
        const { latitude, longitude, accuracy } = position.coords;
        
        try {
          // Validate coordinates
          if (isNaN(latitude) || isNaN(longitude) || latitude === 0 || longitude === 0) {
            throw new Error('Invalid coordinates received');
          }
          
          // Simulate reverse geocoding for demo (in real app, use Google Maps API)
          const mockAddresses = [
            'Mall Road, Kanpur',
            'Civil Lines, Kanpur', 
            'Swaroop Nagar, Kanpur',
            'Govind Nagar, Kanpur',
            'Kalyanpur, Kanpur',
            'Kidwai Nagar, Kanpur',
            'Barra, Kanpur',
            'Shyam Nagar, Kanpur'
          ];
          
          const randomAddress = mockAddresses[Math.floor(Math.random() * mockAddresses.length)];
          const accuracyText = accuracy ? ` (±${Math.round(accuracy)}m)` : '';
          const locationString = `${randomAddress} (GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}${accuracyText})`;
          
          setReportData(prev => ({ ...prev, location: locationString }));
          toast.success(language === 'hindi' ? '📍 स्थान सफलतापूर्वक प्राप्त किया गया!' : '📍 Location obtained successfully!');
        } catch (error) {
          console.error('Geocoding error:', error);
          const locationString = `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          setReportData(prev => ({ ...prev, location: locationString }));
          toast.success(language === 'hindi' ? '📍 जीपीएस स्थान प्राप्त किया गया!' : '📍 GPS location obtained!');
        } finally {
          setIsGettingLocation(false);
        }
      },
      (error) => {
        clearTimeout(timeoutId); // Clear the backup timeout
        setIsGettingLocation(false);
        
        // Silent error logging to avoid console spam in blocked environments
        if (!error.message?.includes('permissions policy')) {
          console.error('Geolocation error details:', {
            code: error.code,
            message: error.message,
            type: error.type || 'Unknown'
          });
        }
        
        let errorMessage = '';
        let helpText = '';
        
        // Check for permissions policy error specifically
        if (error.message && error.message.includes('permissions policy')) {
          setIsLocationAvailable(false);
          // Don't show error toast for permissions policy - just provide fallback
          const mockLocations = [
            'Mall Road, Kanpur',
            'Civil Lines, Kanpur',
            'Swaroop Nagar, Kanpur'
          ];
          const randomLocation = mockLocations[Math.floor(Math.random() * mockLocations.length)];
          
          setReportData(prev => ({ ...prev, location: randomLocation }));
          toast.info(language === 'hindi' 
            ? `सुझाया गया स्थान: ${randomLocation}. आप इसे बदल सकते हैं।`
            : `Suggested location: ${randomLocation}. You can modify this.`);
          return;
        } else {
          switch (error.code) {
            case 1: // PERMISSION_DENIED
              errorMessage = language === 'hindi' ? 'स्थान की अनुमति अस्वीकृत' : 'Location access denied';
              helpText = language === 'hindi' ? 'कृपया ब्राउज़र सेटिंग्स में अनुमति दें' : 'Please allow location access in browser settings';
              break;
            case 2: // POSITION_UNAVAILABLE
              errorMessage = language === 'hindi' ? 'स्थान की जानकारी उपलब्ध नहीं है' : 'Location information unavailable';
              helpText = language === 'hindi' ? 'कृपया अपना जीपीएस चालू करें' : 'Please turn on your GPS';
              break;
            case 3: // TIMEOUT
              errorMessage = language === 'hindi' ? 'स्थान प्राप्त करने में समय अधिक लगा' : 'Location request timed out';
              helpText = language === 'hindi' ? 'कृपया दोबारा कोशिश करें' : 'Please try again';
              break;
            default:
              errorMessage = language === 'hindi' ? 'स्थान प्राप्त करने में त्रुटि' : 'Error getting location';
              helpText = language === 'hindi' ? 'कृपया मैन्युअल रूप से पता दर्ज करें' : 'Please enter address manually';
          }
          
          toast.error(`${errorMessage}. ${helpText}`);
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 60000
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // More specific validation with detailed error messages
    if (!imageFile) {
      toast.error(language === 'hindi' ? 'कृपया तस्वीर अपलोड करें' : 'Please upload an image');
      return;
    }
    
    if (!reportData.description.trim()) {
      toast.error(language === 'hindi' ? 'कृपया समस्या का विवरण दर्ज करें' : 'Please enter problem description');
      return;
    }
    
    if (!reportData.category) {
      toast.error(language === 'hindi' ? 'कृपया समस्या का प्रकार चुनें' : 'Please select problem category');
      return;
    }
    
    if (!reportData.location.trim()) {
      toast.error(language === 'hindi' ? 'कृपया स्थान दर्ज करें' : 'Please enter location');
      return;
    }

    // If "Other Problem" is selected, check if custom problem is provided
    if (reportData.category === t.categories.otherProblem && !reportData.customProblem.trim()) {
      toast.error(language === 'hindi' ? 'कृपया समस्या का विवरण लिखें' : 'Please describe your problem');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Create the final category value
      const finalCategory = reportData.category === t.categories.otherProblem 
        ? reportData.customProblem 
        : reportData.category;
      
      await onSubmitReport({
        ...reportData,
        category: finalCategory
      }, imageFile);
      
      // Reset form only on successful submission
      setReportData({
        image: '',
        description: '',
        category: '',
        location: '',
        priority: 'medium',
        customProblem: ''
      });
      setImagePreview(null);
      setImageFile(null);
      
      // Reset the file input
      const fileInput = document.getElementById('image-upload') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
      
    } catch (error) {
      console.error('Submission error:', error);
      // Error handling is done in the parent component
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Enhanced Mobile-Optimized Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/95 backdrop-blur-md border-b border-orange-200/50 shadow-lg sticky top-0 z-40 safe-area-top"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16 lg:h-20">
            {/* Left side - Logo and Title */}
            <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
              <div className="flex space-x-0.5 sm:space-x-1 flex-shrink-0">
                <div className="w-2.5 h-5 sm:w-3 sm:h-6 lg:w-4 lg:h-8 bg-orange-500 rounded-sm shadow-lg" />
                <div className="w-2.5 h-5 sm:w-3 sm:h-6 lg:w-4 lg:h-8 bg-white border-2 border-gray-300 rounded-sm shadow-lg" />
                <div className="w-2.5 h-5 sm:w-3 sm:h-6 lg:w-4 lg:h-8 bg-green-600 rounded-sm shadow-lg" />
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-base sm:text-lg lg:text-2xl xl:text-3xl font-bold truncate" style={{ color: '#FF9933' }}>
                  VIKSIT KANPUR
                </h1>
                <p className="text-xs text-gray-600 hidden sm:block lg:text-sm">
                  {language === 'hindi' ? 'स्मार्ट शहर पहल' : 'Smart City Initiative'}
                </p>
              </div>
            </div>
            
            {/* Right side - Mobile Optimized Controls */}
            <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
              {/* Language Toggle - Mobile optimized */}
              <div className="hidden sm:block">
                <LanguageToggle 
                  language={language} 
                  onToggle={onLanguageChange}
                />
              </div>
              
              {/* Mobile Language Toggle */}
              <Button
                variant="ghost"
                onClick={() => onLanguageChange(language === 'hindi' ? 'english' : 'hindi')}
                className="sm:hidden text-xs p-2 h-8 w-8"
                size="sm"
              >
                {language === 'hindi' ? 'EN' : 'हिं'}
              </Button>
              
              {/* User Info - Tablet+ only */}
              <div className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-green-50 px-2 lg:px-3 py-1.5 lg:py-2 rounded-full border border-blue-200">
                <User className="h-3 w-3 lg:h-4 lg:w-4 text-blue-600" />
                <div className="text-xs">
                  <p className="font-medium text-gray-800 max-w-16 lg:max-w-24 xl:max-w-none truncate">
                    {language === 'hindi' ? 'नमस्ते' : 'Hello'}, {user.name.split(' / ')[language === 'hindi' ? 0 : 1] || user.name.split(' ')[0]}
                  </p>
                  <p className="text-xs text-gray-600 hidden lg:block">
                    {language === 'hindi' ? 'नागरिक' : 'Citizen'}
                  </p>
                </div>
              </div>

              {/* Mobile User Avatar */}
              <div className="md:hidden w-7 h-7 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center touch-target">
                <User className="h-3 w-3 text-white" />
              </div>
              
              {/* Desktop Actions */}
              <Button
                variant="outline"
                onClick={onViewProfile}
                className="border-orange-200 text-orange-700 hover:bg-orange-50 hidden xl:flex text-xs px-2 py-1"
                size="sm"
              >
                <User className="h-3 w-3 mr-1" />
                {language === 'hindi' ? 'प्रोफाइल' : 'Profile'}
              </Button>
              
              <Button
                variant="outline"
                onClick={onViewHistory}
                className="border-blue-200 text-blue-700 hover:bg-blue-50 hidden xl:flex text-xs px-2 py-1"
                size="sm"
              >
                <History className="h-3 w-3 mr-1" />
                {language === 'hindi' ? 'इतिहास' : 'History'}
              </Button>
              
              {/* Logout Button - Always visible but mobile optimized */}
              <Button
                variant="outline"
                onClick={onLogout}
                className="border-red-200 text-red-700 hover:bg-red-50 text-xs px-1.5 sm:px-3 py-1 touch-target"
                size="sm"
              >
                <LogOut className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-1" />
                <span className="hidden sm:inline text-xs">
                  {language === 'hindi' ? 'लॉगआउट' : 'Logout'}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl mb-3 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            {language === 'hindi' ? 'समस्या रिपोर्ट करें' : 'Report a Problem'}
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            {language === 'hindi' 
              ? 'अपनी समस्या की तस्वीर अपलोड करें और विवरण दर्ज करें' 
              : 'Upload an image of your problem and enter details'}
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-white/95 backdrop-blur-sm border-2 border-blue-200 shadow-2xl mx-1 sm:mx-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 border-b border-blue-200 p-4 sm:p-6">
              <CardTitle className="flex items-center space-x-2 sm:space-x-3 text-blue-700 text-base sm:text-lg lg:text-xl">
                <Camera className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7" />
                <span>
                  {language === 'hindi' ? 'नई समस्या रिपोर्ट' : 'New Problem Report'}
                </span>
              </CardTitle>
            </CardHeader>
            
            <CardContent className="p-4 sm:p-6 lg:p-8">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
                {/* Universal Image Upload - Works on all devices */}
                <UniversalImageUpload
                  imagePreview={imagePreview}
                  imageFile={imageFile}
                  onImageUpload={handleImageUpload}
                  onRemoveImage={handleRemoveImage}
                  language={language}
                  inputId="image-upload"
                />
                  
                  <div className={`
                    border-2 border-dashed rounded-lg sm:rounded-xl p-6 sm:p-8 lg:p-12 text-center 
                    transition-all duration-300 cursor-pointer touch-target relative
                    ${imagePreview 
                      ? 'border-green-400 bg-green-50/50' 
                      : 'border-blue-300 hover:border-blue-400 bg-gradient-to-br from-blue-25 to-green-25 hover:from-blue-50 hover:to-green-50'
                    }
                  `}
                    onClick={handleUploadAreaClick}
                  >
                    {imagePreview ? (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative"
                      >
                        {/* Success Badge */}
                        <div className="absolute -top-3 -right-3 bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center z-10 shadow-lg">
                          <CheckCircle className="w-4 h-4" />
                        </div>
                        
                        {/* Image Preview Container */}
                        <div className="relative overflow-hidden rounded-xl border-4 border-white shadow-2xl bg-white">
                          <img
                            src={imagePreview}
                            alt="Selected Image Preview"
                            className="w-full max-h-80 object-contain mx-auto"
                            onLoad={() => console.log('✅ Image preview displayed successfully')}
                            onError={(e) => {
                              console.error('❌ Image preview failed to display:', e);
                              toast.error(language === 'hindi' ? 'तस्वीर दिखाने में स���स्या' : 'Error displaying image');
                            }}
                          />
                        </div>
                        
                        {/* Image Info Card */}
                        {imageFile && (
                          <motion.div 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="mt-4 text-sm text-gray-600 bg-white rounded-lg p-3 shadow-sm border border-green-200"
                          >
                            <div className="flex items-center justify-center space-x-3">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <div>
                                <p className="font-medium truncate max-w-48">{imageFile.name}</p>
                                <p className="text-xs text-gray-500">{(imageFile.size / 1024).toFixed(1)} KB</p>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex justify-center gap-3 mt-6">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="shadow-lg bg-white hover:bg-red-50 border-red-200 text-red-600"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveImage();
                            }}
                          >
                            <X className="w-4 h-4 mr-2" />
                            {language === 'hindi' ? 'हटाएं' : 'Remove'}
                          </Button>
                          
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="shadow-lg bg-white hover:bg-blue-50 border-blue-200 text-blue-600"
                            onClick={(e) => {
                              e.stopPropagation();
                              const fileInput = document.getElementById('image-upload') as HTMLInputElement;
                              fileInput?.click();
                            }}
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            {language === 'hindi' ? 'बदलें' : 'Change'}
                          </Button>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="space-y-6">
                        <motion.div 
                          className="mx-auto w-24 h-24 bg-gradient-to-br from-blue-400 to-green-500 rounded-full flex items-center justify-center shadow-xl"
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: "spring", stiffness: 300, damping: 10 }}
                        >
                          <Upload className="h-12 w-12 text-white" />
                        </motion.div>
                        <div>
                          <h3 className="text-xl font-semibold text-blue-600 mb-2">
                            {language === 'hindi' 
                              ? 'तस्वीर चुनने के लिए कहीं भी क्लिक करें' 
                              : 'Click anywhere to choose image'}
                          </h3>
                          <p className="text-gray-500">
                            {language === 'hindi' 
                              ? 'JPG, PNG या GIF (अधिकतम 10MB)' 
                              : 'JPG, PNG or GIF (Max 10MB)'}
                          </p>
                        </div>
                      </div>
                    )}
                    
                    {/* Hidden File Input */}
                    <Input
                      id="image-upload"
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/gif"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Category Selection */}
                <div className="space-y-2">
                  <Label>{language === 'hindi' ? 'समस्या का प्रकार' : 'Problem Category'}</Label>
                  <Select 
                    value={reportData.category} 
                    onValueChange={(value) => setReportData(prev => ({ ...prev, category: value, customProblem: '' }))}
                  >
                    <SelectTrigger className="border-blue-200 focus:border-blue-500">
                      <SelectValue placeholder={language === 'hindi' ? 'श्रेणी चुनें' : 'Select Category'} />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Priority Selection */}
                <div className="space-y-2">
                  <Label>{language === 'hindi' ? 'समस्या की प्राथमिकता' : 'Problem Priority'}</Label>
                  <Select 
                    value={reportData.priority} 
                    onValueChange={(value) => setReportData(prev => ({ ...prev, priority: value as 'low' | 'medium' | 'high' }))}
                  >
                    <SelectTrigger className="border-orange-200 focus:border-orange-500">
                      <SelectValue placeholder={language === 'hindi' ? 'प्राथमिकता चुनें' : 'Select Priority'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">
                        <span className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                          <span>{language === 'hindi' ? 'उच्च प्राथमिकता' : 'High Priority'}</span>
                        </span>
                      </SelectItem>
                      <SelectItem value="medium">
                        <span className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                          <span>{language === 'hindi' ? 'मध्यम प्राथमिकता' : 'Medium Priority'}</span>
                        </span>
                      </SelectItem>
                      <SelectItem value="low">
                        <span className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          <span>{language === 'hindi' ? 'कम प्राथमिकता' : 'Low Priority'}</span>
                        </span>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Custom Problem Input */}
                {reportData.category === t.categories.otherProblem && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2"
                  >
                    <Label>
                      {language === 'hindi' ? 'अपनी समस्या का विवरण लिखें' : 'Describe Your Problem'}
                    </Label>
                    <Textarea
                      value={reportData.customProblem}
                      onChange={(e) => setReportData(prev => ({ ...prev, customProblem: e.target.value }))}
                      placeholder={t.messages.otherProblemPlaceholder}
                      className="border-blue-200 focus:border-blue-500 min-h-[100px]"
                      required
                    />
                  </motion.div>
                )}

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{language === 'hindi' ? 'स्थान' : 'Location'}</span>
                    <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="location"
                      value={reportData.location}
                      onChange={(e) => setReportData(prev => ({ ...prev, location: e.target.value }))}
                      placeholder={language === 'hindi' 
                        ? 'पूरा पता लिखें (जैसे: मॉल रोड, कानपुर)' 
                        : 'Enter complete address (e.g., Mall Road, Kanpur)'}
                      className="border-blue-200 focus:border-blue-500 flex-1"
                      required
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={getCurrentLocation}
                      disabled={isGettingLocation || !isLocationAvailable}
                      className={`border-blue-200 px-3 whitespace-nowrap ${
                        !isLocationAvailable 
                          ? 'text-gray-400 border-gray-200 cursor-not-allowed' 
                          : 'text-blue-600 hover:bg-blue-50'
                      }`}
                      title={language === 'hindi' 
                        ? (!isLocationAvailable ? 'स्थान सेवा उपलब्ध नहीं है' : 'वर्तमान स्थान प्राप्त करें')
                        : (!isLocationAvailable ? 'Location service not available' : 'Get current location')}
                    >
                      {isGettingLocation ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600" />
                      ) : (
                        <Navigation className="h-4 w-4" />
                      )}
                      <span className="ml-1 hidden sm:inline">
                        {language === 'hindi' ? 'वर्तमान स्थान' : 'Current Location'}
                      </span>
                    </Button>
                  </div>
                  {isGettingLocation && (
                    <p className="text-xs text-blue-600 flex items-center gap-1">
                      <Navigation className="h-3 w-3 animate-pulse" />
                      {language === 'hindi' ? 'जीपीएस से स्थान प्राप्त किया जा रहा है...' : 'Getting GPS location...'}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">
                    {language === 'hindi' ? 'समस्या का विवरण' : 'Problem Description'}
                  </Label>
                  <Textarea
                    id="description"
                    value={reportData.description}
                    onChange={(e) => setReportData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder={language === 'hindi' 
                      ? 'समस्या के बारे में विस्तार से बताएं...' 
                      : 'Describe the problem in detail...'}
                    className="border-blue-200 focus:border-blue-500 min-h-40"
                    required
                  />
                </div>

                {/* Submit Button */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex justify-center pt-6"
                >
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-12 py-4 text-lg shadow-xl"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-3">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                        <span>
                          {language === 'hindi' ? 'जमा हो रहा है...' : 'Submitting...'}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-3">
                        <Send className="h-5 w-5" />
                        <span>
                          {language === 'hindi' ? 'शिकायत दर्ज करें' : 'Submit Report'}
                        </span>
                      </div>
                    )}
                  </Button>
                </motion.div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}