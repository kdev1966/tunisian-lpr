import { useState, useRef, useEffect } from 'react';
import { Camera, Search, X, Loader2, AlertCircle, CheckCircle2, Info, Settings, LogOut } from 'lucide-react';
import Tesseract from 'tesseract.js';
import type { Vehicle } from './types';
import { searchVehicleByPlate, getAllVehicles } from './lib/supabase';
import { AuthProvider, useAuth } from './lib/auth';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';

function AppContent() {
  const { user, signOut } = useAuth();
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturing, setCapturing] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string>('');
  const [recognizedPlate, setRecognizedPlate] = useState<string>('');
  const [manualPlate, setManualPlate] = useState<string>('');
  const [searchResult, setSearchResult] = useState<Vehicle | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [showInfo, setShowInfo] = useState(true);
  const [isAdminMode, setIsAdminMode] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Toggle between user and admin mode
  const toggleAdminMode = () => {
    if (user) {
      setIsAdminMode(!isAdminMode);
    } else {
      setIsAdminMode(true);
    }
  };

  // Handle admin logout
  const handleAdminLogout = async () => {
    try {
      await signOut();
      setIsAdminMode(false);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  // Load vehicle data from Supabase
  useEffect(() => {
    getAllVehicles()
      .then(data => setVehicles(data))
      .catch(err => {
        console.error('Failed to load vehicle data from Supabase:', err);
        // Fallback to local JSON if Supabase fails
        fetch('/vehicles.json')
          .then(res => res.json())
          .then(data => setVehicles(data))
          .catch(fallbackErr => console.error('Failed to load fallback vehicle data:', fallbackErr));
      });
  }, []);

  // Start camera
  const startCamera = async () => {
    try {
      setError('');
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: { ideal: 'environment' }
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        setCapturing(true);
      }
    } catch (err) {
      setError('Camera access denied. Please enable camera permissions and try again.');
      console.error('Camera error:', err);
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setCapturing(false);
    }
  };

  // Capture and process image
  const captureAndRecognize = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setProcessing(true);
    setError('');
    setRecognizedPlate('');
    setSearchResult(null);

    try {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context not available');
      
      ctx.drawImage(video, 0, 0);
      
      // Enhanced image preprocessing for license plates
      ctx.drawImage(video, 0, 0);
      
      // Get image data for advanced processing
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      // Convert to grayscale and enhance contrast
      for (let i = 0; i < data.length; i += 4) {
        // Convert to grayscale using luminance formula
        const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        
        // Apply adaptive thresholding for better text separation
        const enhanced = gray > 128 ? 255 : Math.max(0, gray * 0.8);
        
        data[i] = enhanced;     // Red
        data[i + 1] = enhanced; // Green  
        data[i + 2] = enhanced; // Blue
        data[i + 3] = 255;      // Alpha
      }
      
      ctx.putImageData(imageData, 0, 0);
      
      // Final OCR preprocessing
      ctx.filter = 'contrast(200%)';
      ctx.drawImage(canvas, 0, 0);
      ctx.filter = 'none';
      
      const processedImageData = canvas.toDataURL('image/png');

      // Perform OCR with optimized configuration for license plates
      const result = await Tesseract.recognize(processedImageData, 'ara+eng', {
        logger: (m) => console.log('OCR Progress:', m)
      });

      const text = result.data.text.trim();
      console.log('OCR Raw Text:', text);

      // Try to extract plate number
      const extractedPlate = extractPlateNumber(text);
      
      if (extractedPlate) {
        console.log('Extracted License Plate:', extractedPlate);
        setRecognizedPlate(extractedPlate);
        await searchVehicle(extractedPlate);
      } else {
        console.log('No valid license plate pattern found in OCR text:', text);
        setError('Could not recognize a valid license plate. Please try again or enter manually.');
      }
    } catch (err) {
      setError('OCR processing failed. Please try again.');
      console.error('OCR error:', err);
    } finally {
      setProcessing(false);
    }
  };

  // Extract Tunisian plate format: X-XX تونس XXXX
  const extractPlateNumber = (text: string): string | null => {
    console.log('Extracting from OCR text:', text);
    
    // Clean and normalize text
    const cleaned = text.replace(/[^\d\sتونس]/g, ' ').replace(/\s+/g, ' ').trim();
    console.log('Cleaned text:', cleaned);
    
    // Enhanced pattern matching with better logic
    const patterns = [
      // Priority 1: Perfect Arabic match with proper spacing
      { regex: /(\d{1,3})\s*تونس\s*(\d{3,4})/, type: 'standard' },
      // Priority 2: Alternative Arabic script encoding
      { regex: /(\d{1,3})\s*[\u062A\u0648\u0646\u0633]+\s*(\d{3,4})/, type: 'alt_arabic' },
      // Priority 3: Reversed format (number first, series second)
      { regex: /(\d{3,4})\s*تونس\s*(\d{1,3})/, type: 'reversed' },
      // Priority 4: Numeric only with context
      { regex: /(\d{1,4})\s*(\d{1,4})/, type: 'numeric' }
    ];

    for (const { regex, type } of patterns) {
      const match = cleaned.match(regex);
      if (match) {
        console.log('Pattern match found:', type, match);
        const [, part1, part2] = match;
        
        if (type === 'standard' && part1 && part2) {
          const result = `${part1} تونس ${part2}`;
          console.log('Returning standard format:', result);
          return result;
        }
        
        if (type === 'alt_arabic' && part1 && part2) {
          const result = `${part1} تونس ${part2}`;
          console.log('Returning alt Arabic format:', result);
          return result;
        }
        
        if (type === 'reversed' && part1 && part2) {
          const result = `${part2} تونس ${part1}`;
          console.log('Returning reversed format:', result);
          return result;
        }
        
        if (type === 'numeric' && part1 && part2) {
          // Smart decision for numeric-only patterns
          const option1 = `${part1} تونس ${part2}`;
          const option2 = `${part2} تونس ${part1}`;
          
          // Prefer the option with proper lengths (1-3 digits + 3-4 digits)
          const valid1 = part1.length >= 1 && part1.length <= 3 && part2.length >= 3 && part2.length <= 4;
          const valid2 = part2.length >= 1 && part2.length <= 3 && part1.length >= 3 && part1.length <= 4;
          
          if (valid1 && !valid2) return option1;
          if (valid2 && !valid1) return option2;
          if (valid1 && valid2) return part1.length <= part2.length ? option1 : option2;
        }
      }
    }
    
    // Last resort: try to extract digits and reconstruct
    const allDigits = cleaned.replace(/[^0-9]/g, '');
    if (allDigits.length >= 5 && allDigits.length <= 7) {
      let series, number;
      if (allDigits.length === 6) {
        series = allDigits.substring(0, 2);
        number = allDigits.substring(2);
      } else if (allDigits.length === 7) {
        series = allDigits.substring(0, 3);
        number = allDigits.substring(3);
      }
      
      if (series && number) {
        const result = `${series} تونس ${number}`;
        console.log('Reconstructed from digits:', result);
        return result;
      }
    }
    
    console.log('No valid plate pattern found');
    return null;
  };

  // Search for vehicle using Supabase
  const searchVehicle = async (plate: string) => {
    const normalized = plate.replace(/\s+/g, ' ').trim();
    
    try {
      // First try exact match with Supabase
      const found = await searchVehicleByPlate(normalized);
      
      if (found) {
        setSearchResult(found);
        setError('');
      } else {
        // Fallback to local search if Supabase doesn't have the record
        const localFound = vehicles.find(v => 
          v.license_plate.replace(/\s+/g, ' ').trim() === normalized ||
          v.license_plate.replace(/\s+/g, '').includes(normalized.replace(/\s+/g, ''))
        );
        
        setSearchResult(localFound || null);
        if (!localFound) {
          setError('No vehicle found with this license plate number.');
        }
      }
    } catch (error) {
      console.error('Error searching vehicle:', error);
      // Fallback to local search on error
      const localFound = vehicles.find(v => 
        v.license_plate.replace(/\s+/g, ' ').trim() === normalized ||
        v.license_plate.replace(/\s+/g, '').includes(normalized.replace(/\s+/g, ''))
      );
      
      setSearchResult(localFound || null);
      if (!localFound) {
        setError('No vehicle found with this license plate number.');
      }
    }
  };

  // Manual search
  const handleManualSearch = async () => {
    if (manualPlate.trim()) {
      setRecognizedPlate(manualPlate);
      await searchVehicle(manualPlate);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'text-green-600 bg-green-50';
      case 'suspended': return 'text-orange-600 bg-orange-50';
      case 'expired': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Tunisian License Plate Recognition
                </h1>
                <p className="text-sm text-slate-600">
                  Real-time OCR and vehicle database lookup
                </p>
              </div>
            </div>
            
            {/* Admin Controls */}
            <div className="flex items-center gap-3">
              {user && (
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <span>Welcome, {user.email}</span>
                  <button
                    onClick={handleAdminLogout}
                    className="flex items-center gap-1 px-3 py-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
              <button
                onClick={toggleAdminMode}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isAdminMode 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Settings className="w-4 h-4" />
                {user && isAdminMode ? 'Exit Admin' : 'Admin Panel'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Conditional Rendering: Admin Mode or User Mode */}
        {isAdminMode ? (
          // Admin Mode: Show Admin Dashboard or Login
          user ? (
            <AdminDashboard onBack={() => setIsAdminMode(false)} />
          ) : (
            <AdminLogin onLoginSuccess={() => setIsAdminMode(true)} />
          )
        ) : (
          // User Mode: Show OCR Interface
          <>
        {/* Info Banner */}
        {showInfo && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900 mb-1">How to use</h3>
              <p className="text-sm text-blue-800">
                Click "Start Camera" to capture license plates, or enter a plate number manually. 
                Tunisian plates follow the format: XXX تونس XXXX (e.g., 159 تونس 1234)
              </p>
            </div>
            <button onClick={() => setShowInfo(false)} className="text-blue-600 hover:text-blue-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-800 flex-1">{error}</p>
            <button onClick={() => setError('')} className="text-red-600 hover:text-red-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Camera Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Camera Capture</h2>
            
            <div className="space-y-4">
              {/* Video Preview */}
              <div className="relative aspect-video bg-slate-900 rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
                {!capturing && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Camera className="w-16 h-16 mx-auto mb-3 opacity-50" />
                      <p className="text-sm opacity-75">Camera not active</p>
                    </div>
                  </div>
                )}
                {processing && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Loader2 className="w-12 h-12 mx-auto mb-2 animate-spin" />
                      <p className="text-sm">Processing image...</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Camera Controls */}
              <div className="flex gap-3">
                {!capturing ? (
                  <button
                    onClick={startCamera}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <Camera className="w-5 h-5" />
                    Start Camera
                  </button>
                ) : (
                  <>
                    <button
                      onClick={captureAndRecognize}
                      disabled={processing}
                      className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <Camera className="w-5 h-5" />
                      Capture & Recognize
                    </button>
                    <button
                      onClick={stopCamera}
                      className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                    >
                      Stop
                    </button>
                  </>
                )}
              </div>

              {/* Recognized Plate */}
              {recognizedPlate && (
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <p className="text-sm text-slate-600 mb-1">Recognized Plate:</p>
                  <p className="text-2xl font-bold text-slate-900 font-mono text-right">
                    {recognizedPlate}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Manual Entry & Results */}
          <div className="space-y-6">
            {/* Manual Entry */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Manual Entry</h2>
              
              <div className="flex gap-3">
                <input
                  type="text"
                  value={manualPlate}
                  onChange={(e) => setManualPlate(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleManualSearch()}
                  placeholder="e.g., 159 تونس 1234"
                  className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-right font-mono"
                  dir="rtl"
                />
                <button
                  onClick={handleManualSearch}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Search className="w-5 h-5" />
                  Search
                </button>
              </div>
            </div>

            {/* Search Results */}
            {searchResult && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-900">Vehicle Information</h2>
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                
                <div className="space-y-4">
                  {/* License Plate */}
                  <div className="bg-slate-900 text-white rounded-lg p-4 text-center">
                    <p className="text-sm opacity-75 mb-1">License Plate</p>
                    <p className="text-3xl font-bold font-mono">
                      {searchResult.license_plate}
                    </p>
                  </div>

                  {/* Vehicle Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Owner</p>
                      <p className="font-semibold text-slate-900">{searchResult.owner_name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Phone</p>
                      <p className="font-semibold text-slate-900">{searchResult.owner_phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Vehicle</p>
                      <p className="font-semibold text-slate-900">
                        {searchResult.vehicle_make} {searchResult.vehicle_model}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Year</p>
                      <p className="font-semibold text-slate-900">{searchResult.vehicle_year}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Color</p>
                      <p className="font-semibold text-slate-900">{searchResult.vehicle_color}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Region</p>
                      <p className="font-semibold text-slate-900">{searchResult.region}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Plate Type</p>
                      <p className="font-semibold text-slate-900">{searchResult.plate_type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Status</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(searchResult.status)}`}>
                        {searchResult.status}
                      </span>
                    </div>
                  </div>

                  {/* Registration Date */}
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-sm text-slate-600 mb-1">Registration Date</p>
                    <p className="font-semibold text-slate-900">
                      {new Date(searchResult.registration_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

            {/* Database Stats */}
            <div className="mt-8 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-semibold text-slate-600 mb-2">Database Statistics</h3>
              <p className="text-2xl font-bold text-slate-900">{vehicles.length} vehicles registered</p>
            </div>

            {/* Hidden Canvas for Image Processing */}
            <canvas ref={canvasRef} className="hidden" />
          </>
        )}
      </main>
    </div>
  );
}

// Main App component wrapped with AuthProvider
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
