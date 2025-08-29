import React, { useState, useRef, useCallback } from 'react';
import { Upload, Play, Pause, Download, Settings, Music, Film, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

const BRollSyncer = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [referenceVideo, setReferenceVideo] = useState(null);
  const [brollVideos, setBrollVideos] = useState([]);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [musicOption, setMusicOption] = useState('match');
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewVideo, setPreviewVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const referenceInputRef = useRef();
  const brollInputRef = useRef();
  const videoRef = useRef();

  const handleReferenceUpload = useCallback((event) => {
    const file = event.target.files[0];
    if (file) {
      setReferenceVideo({
        file: file,
        url: URL.createObjectURL(file),
        name: file.name
      });
      
      // Simulate analysis
      setTimeout(() => {
        setAnalysisResults({
          bpm: 128,
          duration: 15.3,
          cuts: 12,
          avgCutLength: 1.2,
          colorTone: 'warm',
          transitions: ['hard_cut', 'fade', 'jump_cut'],
          mood: 'energetic'
        });
      }, 2000);
    }
  }, []);

  const handleBrollUpload = useCallback((event) => {
    const files = Array.from(event.target.files);
    const videoFiles = files.map(file => ({
      file: file,
      url: URL.createObjectURL(file),
      name: file.name,
      duration: Math.random() * 20 + 5 // Mock duration
    }));
    setBrollVideos(videoFiles);
  }, []);

  const startProcessing = useCallback(() => {
    setIsProcessing(true);
    
    // Simulate video processing
    setTimeout(() => {
      setPreviewVideo({
        url: referenceVideo?.url, // Using reference as mock preview
        name: 'synced_broll_output.mp4'
      });
      setIsProcessing(false);
      setCurrentStep(4);
    }, 5000);
  }, [referenceVideo]);

  const togglePlayPause = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const steps = [
    { number: 1, title: 'Upload Reference', icon: Upload },
    { number: 2, title: 'Upload B-Roll', icon: Film },
    { number: 3, title: 'Configure Style', icon: Settings },
    { number: 4, title: 'Preview Result', icon: Play },
    { number: 5, title: 'Export Video', icon: Download }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-slate-800">B-Roll Syncer</h1>
          <p className="text-slate-600 text-sm mt-1">Match your footage to any reference style</p>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.number;
            const isCompleted = currentStep > step.number;
            
            return (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                  isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' :
                  isActive ? 'bg-blue-500 border-blue-500 text-white' :
                  'bg-white border-slate-300 text-slate-400'
                }`}>
                  {isCompleted ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <div className="ml-3 hidden md:block">
                  <p className={`text-sm font-medium ${isActive ? 'text-blue-600' : isCompleted ? 'text-emerald-600' : 'text-slate-500'}`}>
                    Step {step.number}
                  </p>
                  <p className={`text-xs ${isActive ? 'text-blue-500' : isCompleted ? 'text-emerald-500' : 'text-slate-400'}`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${isCompleted ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                )}
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          {/* Step 1: Reference Video Upload */}
          {currentStep === 1 && (
            <div className="text-center">
              <h2 className="text-xl font-semibold text-slate-800 mb-4">Upload Reference Video</h2>
              <p className="text-slate-600 mb-8">Upload an Instagram Reel or TikTok video to analyze its editing style</p>
              
              <div 
                className="border-2 border-dashed border-slate-300 rounded-xl p-12 hover:border-blue-400 transition-colors cursor-pointer"
                onClick={() => referenceInputRef.current?.click()}
              >
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600 mb-2">Click to upload reference video</p>
                <p className="text-sm text-slate-500">MP4, MOV up to 100MB</p>
                <input
                  ref={referenceInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleReferenceUpload}
                  className="hidden"
                />
              </div>

              {referenceVideo && (
                <div className="mt-8 p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Film className="w-5 h-5 text-blue-500 mr-2" />
                      <span className="font-medium text-slate-800">{referenceVideo.name}</span>
                    </div>
                    {analysisResults ? (
                      <CheckCircle className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <div className="animate-spin w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full" />
                    )}
                  </div>
                  
                  {analysisResults && (
                    <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="text-center">
                        <p className="text-slate-500">BPM</p>
                        <p className="font-semibold text-slate-800">{analysisResults.bpm}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-slate-500">Cuts</p>
                        <p className="font-semibold text-slate-800">{analysisResults.cuts}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-slate-500">Avg Cut</p>
                        <p className="font-semibold text-slate-800">{analysisResults.avgCutLength}s</p>
                      </div>
                      <div className="text-center">
                        <p className="text-slate-500">Tone</p>
                        <p className="font-semibold text-slate-800 capitalize">{analysisResults.colorTone}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Step 2: B-Roll Upload */}
          {currentStep === 2 && (
            <div className="text-center">
              <h2 className="text-xl font-semibold text-slate-800 mb-4">Upload Your B-Roll Footage</h2>
              <p className="text-slate-600 mb-8">Upload the raw video clips you want to edit in the reference style</p>
              
              <div 
                className="border-2 border-dashed border-slate-300 rounded-xl p-12 hover:border-blue-400 transition-colors cursor-pointer"
                onClick={() => brollInputRef.current?.click()}
              >
                <Film className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600 mb-2">Click to upload B-roll clips</p>
                <p className="text-sm text-slate-500">Select multiple MP4/MOV files</p>
                <input
                  ref={brollInputRef}
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={handleBrollUpload}
                  className="hidden"
                />
              </div>

              {brollVideos.length > 0 && (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {brollVideos.map((video, index) => (
                    <div key={index} className="p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center">
                        <Film className="w-5 h-5 text-blue-500 mr-2" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-slate-800 truncate">{video.name}</p>
                          <p className="text-sm text-slate-500">{video.duration.toFixed(1)}s</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Configure Style */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-semibold text-slate-800 mb-4">Configure Style Matching</h2>
              <p className="text-slate-600 mb-8">Choose how to handle music and fine-tune the editing style</p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-slate-800 mb-4 flex items-center">
                    <Music className="w-5 h-5 mr-2" />
                    Music Options
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="music"
                        value="match"
                        checked={musicOption === 'match'}
                        onChange={(e) => setMusicOption(e.target.value)}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium text-slate-800">Use Reference Audio</p>
                        <p className="text-sm text-slate-600">Extract and use the exact audio from reference video</p>
                      </div>
                    </label>
                    <label className="flex items-center p-4 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="music"
                        value="suggest"
                        checked={musicOption === 'suggest'}
                        onChange={(e) => setMusicOption(e.target.value)}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium text-slate-800">Suggest Similar Tracks</p>
                        <p className="text-sm text-slate-600">Find royalty-free music with similar tempo and mood</p>
                      </div>
                    </label>
                  </div>
                </div>

                {analysisResults && (
                  <div>
                    <h3 className="font-medium text-slate-800 mb-4">Detected Style Elements</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <p className="font-medium text-slate-800 mb-2">Pacing</p>
                        <p className="text-sm text-slate-600">{analysisResults.bpm} BPM • {analysisResults.cuts} cuts • {analysisResults.avgCutLength}s avg</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <p className="font-medium text-slate-800 mb-2">Visual Style</p>
                        <p className="text-sm text-slate-600 capitalize">{analysisResults.colorTone} tone • {analysisResults.mood} mood</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Preview */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-xl font-semibold text-slate-800 mb-4">Preview Your Synced Video</h2>
              <p className="text-slate-600 mb-8">Review the automatically generated edit before exporting</p>
              
              {isProcessing ? (
                <div className="text-center py-12">
                  <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
                  <p className="text-slate-600">Processing your video...</p>
                  <p className="text-sm text-slate-500 mt-2">This may take a few minutes</p>
                </div>
              ) : previewVideo ? (
                <div className="space-y-6">
                  <div className="bg-black rounded-lg overflow-hidden aspect-video max-w-2xl mx-auto">
                    <video
                      ref={videoRef}
                      src={previewVideo.url}
                      className="w-full h-full object-cover"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                    />
                  </div>
                  <div className="flex justify-center">
                    <button
                      onClick={togglePlayPause}
                      className="flex items-center px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                      {isPlaying ? 'Pause' : 'Play Preview'}
                    </button>
                  </div>
                  
                  <div className="bg-slate-50 rounded-lg p-6">
                    <h3 className="font-medium text-slate-800 mb-4">Edit Summary</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500">Total Duration</p>
                        <p className="font-semibold text-slate-800">15.3s</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Clips Used</p>
                        <p className="font-semibold text-slate-800">{brollVideos.length}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Sync Accuracy</p>
                        <p className="font-semibold text-emerald-600">94%</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-slate-600">Click "Start Processing" to generate your synced video</p>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Export */}
          {currentStep === 5 && (
            <div className="text-center">
              <h2 className="text-xl font-semibold text-slate-800 mb-4">Export Your Video</h2>
              <p className="text-slate-600 mb-8">Choose your export format and download</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-lg mx-auto">
                <button className="p-6 border-2 border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all">
                  <div className="text-2xl mb-2">📱</div>
                  <p className="font-medium text-slate-800">Instagram Stories</p>
                  <p className="text-sm text-slate-600">9:16 Vertical</p>
                </button>
                <button className="p-6 border-2 border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all">
                  <div className="text-2xl mb-2">⬜</div>
                  <p className="font-medium text-slate-800">Instagram Feed</p>
                  <p className="text-sm text-slate-600">1:1 Square</p>
                </button>
              </div>
              
              <button className="mt-8 flex items-center px-8 py-4 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors mx-auto">
                <Download className="w-5 h-5 mr-2" />
                Download Video
              </button>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-12 pt-8 border-t border-slate-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="flex items-center px-6 py-3 text-slate-600 hover:text-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Previous
            </button>
            
            {currentStep === 3 && referenceVideo && brollVideos.length > 0 && !isProcessing && (
              <button
                onClick={startProcessing}
                className="flex items-center px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Start Processing
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            )}
            
            {currentStep !== 3 && currentStep < 5 && (
              <button
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && !analysisResults) ||
                  (currentStep === 2 && brollVideos.length === 0) ||
                  (currentStep === 4 && !previewVideo)
                }
                className="flex items-center px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BRollSyncer;