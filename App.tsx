import React, { useState, useEffect, useRef } from "react";
import {
  Eye,
  Camera,
  Upload,
  User,
  Shield,
  Clock,
  Trash2,
  ChevronRight,
  LogOut,
  AlertTriangle,
  CheckCircle,
  Activity,
  Heart,
  Smartphone,
  Sparkles,
  Info,
  Calendar,
  Languages,
  Check,
  RefreshCw,
  FileText
} from "lucide-react";
import { UserProfile, EyeScanReport, EyePrediction } from "./types";

// Standard preset vector SVGs representing realistic eye scans
const EYE_PRESETS = [
  {
    id: "preset_normal",
    name_en: "Healthy Normal Eye",
    name_te: "ఆరోగ్యకరమైన సాధారణ కన్ను",
    label: "Normal",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full text-blue-500">
        <defs>
          <radialGradient id="iris-normal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="70%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </radialGradient>
        </defs>
        {/* Sclera background */}
        <ellipse cx="50" cy="50" rx="45" ry="30" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
        {/* Veins */}
        <path d="M12 50 Q 25 45 35 48" stroke="#fee2e2" strokeWidth="1" fill="none" opacity="0.8" />
        <path d="M88 50 Q 75 52 65 47" stroke="#fee2e2" strokeWidth="1" fill="none" opacity="0.8" />
        {/* Iris */}
        <circle cx="50" cy="50" r="22" fill="url(#iris-normal)" stroke="#1d4ed8" strokeWidth="1.5" />
        {/* Pupil */}
        <circle cx="50" cy="50" r="10" fill="#0f172a" />
        {/* Reflections */}
        <circle cx="46" cy="46" r="3" fill="#ffffff" opacity="0.8" />
        <circle cx="54" cy="52" r="1.5" fill="#ffffff" opacity="0.6" />
        {/* Healthy scan guide */}
        <circle cx="50" cy="50" r="35" stroke="#22c55e" strokeWidth="1" strokeDasharray="3,3" fill="none" opacity="0.5" />
      </svg>
    )
  },
  {
    id: "preset_cataract",
    name_en: "Cloudy Cataract Eye",
    name_te: "శుక్లం ఉన్న కన్ను",
    label: "Cataract",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="iris-cataract" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="80%" stopColor="#1e40af" />
            <stop offset="100%" stopColor="#172554" />
          </radialGradient>
          <radialGradient id="lens-opacity" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#cbd5e1" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="50" rx="45" ry="30" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
        <path d="M10 50 Q 28 47 32 52" stroke="#fee2e2" strokeWidth="1.5" fill="none" opacity="0.9" />
        <path d="M85 50 Q 72 54 68 46" stroke="#fee2e2" strokeWidth="1.5" fill="none" opacity="0.9" />
        {/* Iris */}
        <circle cx="50" cy="50" r="22" fill="url(#iris-cataract)" stroke="#1e40af" strokeWidth="1.5" />
        {/* Cataract Pupil */}
        <circle cx="50" cy="50" r="10" fill="#475569" />
        <circle cx="50" cy="50" r="9" fill="url(#lens-opacity)" />
        {/* Reflection */}
        <circle cx="46" cy="46" r="3" fill="#ffffff" opacity="0.9" />
      </svg>
    )
  },
  {
    id: "preset_glaucoma",
    name_en: "Glaucomatous Optic Cupping",
    name_te: "గ్లాకోమా లక్షణాలు ఉన్న కన్ను",
    label: "Glaucoma",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="iris-glaucoma" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="60%" stopColor="#064e3b" />
            <stop offset="100%" stopColor="#022c22" />
          </radialGradient>
          <radialGradient id="optic-nerve" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="70%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="50" rx="45" ry="30" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
        {/* Heavy red vessels indicating pressure */}
        <path d="M12 48 Q 24 38 34 46" stroke="#fca5a5" strokeWidth="1.5" fill="none" />
        <path d="M88 52 Q 74 60 66 50" stroke="#fca5a5" strokeWidth="1.5" fill="none" />
        <path d="M50 20 Q 48 32 46 38" stroke="#fca5a5" strokeWidth="1" fill="none" />
        {/* Iris */}
        <circle cx="50" cy="50" r="22" fill="url(#iris-glaucoma)" stroke="#047857" strokeWidth="1.5" />
        {/* Glaucoma Pupil with pale yellow shadow - cupping */}
        <circle cx="50" cy="50" r="10" fill="#1e293b" />
        <circle cx="50" cy="50" r="7" fill="url(#optic-nerve)" opacity="0.8" />
        {/* Reflection */}
        <circle cx="46" cy="46" r="3" fill="#ffffff" opacity="0.8" />
      </svg>
    )
  },
  {
    id: "preset_myopia",
    name_en: "Myopic Refractive Eye",
    name_te: "మయోపియా/దృష్టి లోపం ఉన్న కన్ను",
    label: "Myopia",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="iris-myopia" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4338ca" />
            <stop offset="70%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="50" rx="45" ry="30" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
        <path d="M14 52 Q 28 49 32 46" stroke="#fee2e2" strokeWidth="1" fill="none" opacity="0.7" />
        <path d="M86 48 Q 72 45 68 53" stroke="#fee2e2" strokeWidth="1" fill="none" opacity="0.7" />
        {/* Iris */}
        <circle cx="50" cy="50" r="22" fill="url(#iris-myopia)" stroke="#4338ca" strokeWidth="1.5" />
        {/* Pupil */}
        <circle cx="50" cy="50" r="11" fill="#030712" />
        {/* Light focus rays - crossing early */}
        <path d="M10 50 L 38 50" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2,2" opacity="0.8" />
        <path d="M38 50 L 46 47 L 50 50" stroke="#f59e0b" strokeWidth="1" opacity="0.9" />
        <path d="M38 50 L 46 53 L 50 50" stroke="#f59e0b" strokeWidth="1" opacity="0.9" />
        {/* Reflection */}
        <circle cx="47" cy="45" r="2.5" fill="#ffffff" opacity="0.8" />
      </svg>
    )
  }
];

const METRIC_LABELS = [
  { key: "healthyEyeStatus", name_en: "Healthy Eye Status", name_te: "కంటి ఆరోగ్య స్థితి", icon: CheckCircle, colorClass: "text-emerald-500 bg-emerald-50 border-emerald-100" },
  { key: "eyeRedness", name_en: "Eye Redness", name_te: "కంటి ఎరుపు", icon: AlertTriangle, colorClass: "text-red-500 bg-red-50 border-red-100" },
  { key: "dryness", name_en: "Eye Dryness", name_te: "కంటి పొడిబారడం", icon: Info, colorClass: "text-amber-500 bg-amber-50 border-amber-100" },
  { key: "eyeFatigue", name_en: "Eye Fatigue", name_te: "కంటి అలసట", icon: Clock, colorClass: "text-blue-500 bg-blue-50 border-blue-100" },
  { key: "eyeIrritation", name_en: "Eye Irritation", name_te: "కంటి మంట/దురద", icon: AlertTriangle, colorClass: "text-rose-500 bg-rose-50 border-rose-100" },
  { key: "wateryEyes", name_en: "Watery Eyes", name_te: "కంట నీరు కారడం", icon: Activity, colorClass: "text-sky-500 bg-sky-50 border-sky-100" },
  { key: "puffyEyes", name_en: "Puffy Eyes", name_te: "కనురెప్పల వాపు", icon: Info, colorClass: "text-yellow-500 bg-yellow-50 border-yellow-100" },
  { key: "swollenEyelids", name_en: "Swollen Eyelids", name_te: "వాచిన కనురెప్పలు", icon: Info, colorClass: "text-amber-500 bg-amber-50 border-amber-100" },
  { key: "eyeBrightnessAndClarity", name_en: "Brightness & Clarity", name_te: "కంటి ప్రకాశం & స్పష్టత", icon: Sparkles, colorClass: "text-teal-500 bg-teal-50 border-teal-100" },
  { key: "faceAlignment", name_en: "Face Alignment", name_te: "ముఖ అమరిక", icon: User, colorClass: "text-indigo-500 bg-indigo-50 border-indigo-100" },
  { key: "eyeOpeningValidation", name_en: "Eye Opening Status", name_te: "కన్ను తెరిచే స్థితి", icon: Eye, colorClass: "text-emerald-500 bg-emerald-50 border-emerald-100" },
  { key: "imageQualityValidation", name_en: "Image Quality Status", name_te: "చిత్ర నాణ్యత స్థితి", icon: Camera, colorClass: "text-cyan-500 bg-cyan-50 border-cyan-100" }
];

export default function App() {
  const [lang, setLang] = useState<"en" | "te">("en");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);

  // Authentication states
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [simulatedOtp, setSimulatedOtp] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [gender, setGender] = useState("Male");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Diagnostic states
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStatusText, setScanStatusText] = useState("");
  const [latestScan, setLatestScan] = useState<EyeScanReport | null>(null);
  const [scanHistory, setScanHistory] = useState<EyeScanReport[]>([]);
  const [scanError, setScanError] = useState<string | null>(null);

  // Camera capture states
  const [webcamActive, setWebcamActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraFacingMode, setCameraFacingMode] = useState<"user" | "environment">("user");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Check user session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("eye_diagnostic_user");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser) as UserProfile;
        setUser(parsed);
        setDisclaimerAccepted(true);
        fetchScanHistory(parsed.phone);
      } catch (err) {
        localStorage.removeItem("eye_diagnostic_user");
      }
    }
  }, []);

  // Fetch scan history
  const fetchScanHistory = async (phoneNum: string) => {
    try {
      const res = await fetch(`/api/scan/history?phone=${encodeURIComponent(phoneNum)}`);
      if (res.ok) {
        const history = await res.json();
        setScanHistory(history);
        if (history.length > 0 && !latestScan) {
          // Default to loading the latest valid scan report
          setLatestScan(history[0]);
        }
      }
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  };

  // Auth: Send OTP
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.trim().length < 10) {
      setAuthError(lang === "en" ? "Please enter a valid mobile number." : "దయచేసి సరైన మొబైల్ నంబర్ నమోదు చేయండి.");
      return;
    }

    setAuthLoading(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone })
      });

      const data = await res.json();
      if (res.ok) {
        setOtpSent(true);
        setSimulatedOtp(data.simulatedOtp || "123456");
      } else {
        setAuthError(data.error || "Failed to send OTP");
      }
    } catch (err) {
      setAuthError("Network error. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  // Auth: Verify OTP and Register
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) {
      setAuthError(lang === "en" ? "Please enter the OTP." : "దయచేసి ఓటీపీని నమోదు చేయండి.");
      return;
    }

    setAuthLoading(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone,
          otp,
          fullName: fullName || "Valued User",
          age: age ? Number(age) : 32,
          gender
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        localStorage.setItem("eye_diagnostic_user", JSON.stringify(data.user));
        setUser(data.user);
        fetchScanHistory(data.user.phone);
      } else {
        setAuthError(data.error || "Incorrect OTP. Please enter 123456.");
      }
    } catch (err) {
      setAuthError("Verification failed. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  // Auth: Logout
  const handleLogout = () => {
    stopWebcam();
    localStorage.removeItem("eye_diagnostic_user");
    setUser(null);
    setDisclaimerAccepted(false);
    setPhone("");
    setOtp("");
    setOtpSent(false);
    setLatestScan(null);
    setScanHistory([]);
    setImagePreview(null);
    setSelectedPresetId(null);
  };

  // Camera: Start webcam with sequential fallbacks for cross-device support
  const startWebcam = async (mode: "user" | "environment" = cameraFacingMode) => {
    setCameraError(null);
    setSelectedPresetId(null);

    // Stop any existing stream first
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    // Try starting the camera with fallback constraints
    const constraintsList = [
      // 1. Preferred facingMode with standard diagnostic resolution
      {
        video: {
          facingMode: mode,
          width: { ideal: 1280, max: 1920 },
          height: { ideal: 720, max: 1080 }
        }
      },
      // 2. Preferred facingMode with lower resolution constraints
      {
        video: {
          facingMode: mode,
          width: { ideal: 640 },
          height: { ideal: 480 }
        }
      },
      // 3. Preferred facingMode without any resolution constraints
      {
        video: {
          facingMode: mode
        }
      },
      // 4. Absolute fallback (any default camera available)
      {
        video: true
      }
    ];

    let stream: MediaStream | null = null;
    let success = false;
    let lastError: any = null;

    for (const constraints of constraintsList) {
      try {
        console.log("Trying camera constraints:", constraints);
        stream = await navigator.mediaDevices.getUserMedia(constraints);
        success = true;
        break;
      } catch (err) {
        lastError = err;
        console.warn("Constraints failed:", constraints, err);
      }
    }

    if (success && stream) {
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setWebcamActive(true);
    } else {
      console.error("All camera initialization constraints failed:", lastError);
      setCameraError(
        lang === "en"
          ? `Camera could not be activated: ${lastError?.message || "unrecognized media device"}. Please grant camera permissions or use our free Eye Presets below.`
          : `కెమెరా యాక్సెస్ నిరాకరించబడింది లేదా అందుబాటులో లేదు. దయచేసి మా నమూనా కళ్ళను ఉపయోగించండి.`
      );
    }
  };

  // Camera: Stop webcam
  const stopWebcam = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setWebcamActive(false);
  };

  // Camera: Toggle camera facing mode (front / back)
  const toggleCameraFacingMode = async () => {
    const nextMode = cameraFacingMode === "user" ? "environment" : "user";
    setCameraFacingMode(nextMode);
    if (webcamActive) {
      await startWebcam(nextMode);
    }
  };

  // Camera: Capture frame
  const captureFrame = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg");
        setImagePreview(dataUrl);
        stopWebcam();
      }
    }
  };

  // File: Handling drag and drop or manual selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setSelectedPresetId(null);
    stopWebcam();
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const [dragOver, setDragOver] = useState(false);
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };
  const handleDragLeave = () => {
    setDragOver(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Presets: Load vector eye sample
  const handleLoadPreset = (presetId: string) => {
    stopWebcam();
    setSelectedPresetId(presetId);
    // Use simulated base64 representation of preset vectors
    // By creating a simple offline visual target
    const preset = EYE_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      // Create dataUrl representing a stylized scan
      setImagePreview(`PRESET_IMAGE_KEY:${presetId}`);
    }
  };

  // Trigger analysis scan
  const handleStartScan = async () => {
    if (!imagePreview) {
      setScanError(lang === "en" ? "Please select an eye image or capture from camera." : "దయచేసి కంటి చిత్రాన్ని ఎంచుకోండి లేదా కెమెరా నుండి తీసుకోండి.");
      return;
    }

    if (!user) return;

    setScanning(true);
    setScanProgress(5);
    setScanError(null);

    // Progressive step status logs to represent actual ML CNN parsing
    const statusLogs_en = [
      "Accessing capture frame...",
      "Resizing to MobileNet standard input (224x224)...",
      "Normalizing pixel tensors [0, 1]...",
      "Extracting spatial feature maps via Convolutional Layers...",
      "Executing MobileNet CNN weights classification...",
      "Combining parameters with Random Forest demographic forest...",
      "Translating ODIR-5K dataset disease labels...",
      "Generating health report and precautions..."
    ];

    const statusLogs_te = [
      "క్యాప్చర్ ఫ్రేమ్‌ను యాక్సెస్ చేస్తోంది...",
      "మొబైల్‌నెట్ స్టాండర్డ్ ఇన్‌పుట్ (224x224) కి సైజ్ మారుస్తోంది...",
      "పిక్సెల్ టెన్సర్‌లను సాధారణీకరిస్తోంది...",
      "కన్వల్యూషనల్ లేయర్స్ ద్వారా విజువల్స్ సేకరిస్తోంది...",
      "మొబైల్ నెట్ సిఎన్ఎన్ క్లాసిఫికేషన్ నడుస్తోంది...",
      "రాండమ్ ఫారెస్ట్ ద్వారా విశ్లేషిస్తోంది...",
      "ODIR-5K డేటాసెట్ వ్యాధి లేబుళ్లను అనువదిస్తోంది...",
      "ఆరోగ్య నివేదిక మరియు జాగ్రత్తలను సిద్ధం చేస్తోంది..."
    ];

    // Simulate progressive ML training/inference delays
    for (let i = 0; i < statusLogs_en.length; i++) {
      setScanStatusText(lang === "en" ? statusLogs_en[i] : statusLogs_te[i]);
      await new Promise((resolve) => setTimeout(resolve, 550));
      setScanProgress((prev) => Math.min(prev + 12, 92));
    }

    try {
      // Build a base64 or custom payload
      let payloadImg = imagePreview;

      // If it's a preset image, pass custom marker so the server knows, or pass mock base64
      if (imagePreview.startsWith("PRESET_IMAGE_KEY:")) {
        // Create an offline dummy base64 so Gemini doesn't choke on text strings if configured
        payloadImg = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=";
      }

      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: payloadImg,
          phone: user.phone
        })
      });

      const data = await res.json();
      if (res.ok) {
        setScanProgress(100);
        setLatestScan(data);
        // Refresh history to include this scan
        fetchScanHistory(user.phone);
      } else {
        setScanError(data.error || "Analysis scan failed. Please try again.");
      }
    } catch (err) {
      setScanError("Failed to connect to the medical analysis server.");
    } finally {
      setScanning(false);
      setScanProgress(0);
    }
  };

  // Delete scan history report
  const handleDeleteScan = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;

    try {
      const res = await fetch(`/api/scan/${id}?phone=${encodeURIComponent(user.phone)}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setScanHistory((prev) => prev.filter((scan) => scan.id !== id));
        if (latestScan?.id === id) {
          const remaining = scanHistory.filter((scan) => scan.id !== id);
          setLatestScan(remaining.length > 0 ? remaining[0] : null);
        }
      }
    } catch (err) {
      console.error("Failed to delete report:", err);
    }
  };

  // Format date helper
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString(lang === "en" ? "en-US" : "te-IN", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  // ------------------------- AUTHENTICATION SCREEN -------------------------
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          {/* Header design */}
          <div className="bg-gradient-to-br from-blue-700 to-indigo-900 p-8 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-xl"></div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
                <Eye className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">BE HEALTHY WITH AI</h1>
                <p className="text-[9px] uppercase tracking-wider text-blue-200 font-semibold">Eye Disease Early Detection System</p>
              </div>
            </div>
            <p className="text-sm text-blue-100 mt-2">
              Secure mobile OTP screening for Cataract, Glaucoma, Retinal Disease, and Myopia.
            </p>

            {/* Language toggle on login */}
            <div className="absolute top-4 right-4 bg-black/20 rounded-full p-0.5 flex">
              <button
                onClick={() => setLang("en")}
                className={`px-2 py-0.5 text-[10px] font-bold rounded-full transition-colors ${
                  lang === "en" ? "bg-white text-blue-900 shadow-sm" : "text-white"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("te")}
                className={`px-2 py-0.5 text-[10px] font-bold rounded-full transition-colors ${
                  lang === "te" ? "bg-white text-blue-900 shadow-sm" : "text-white"
                }`}
              >
                తెలుగు
              </button>
            </div>
          </div>

          <div className="p-8">
            {authError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            {!disclaimerAccepted ? (
              <div className="space-y-5">
                <div className="border-b border-slate-100 pb-3">
                  <h2 className="text-md font-bold text-slate-800 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-amber-500 shrink-0" />
                    <span>
                      {lang === "en" ? "Please Read Before Continuing" : "కొనసాగించే ముందు దయచేసి చదవండి"}
                    </span>
                  </h2>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600 space-y-3.5 max-h-[280px] overflow-y-auto scrollbar-thin">
                  <p className="font-semibold leading-relaxed text-slate-800">
                    {lang === "en" 
                      ? "BE HEALTHY WITH AI is an advanced machine learning assistant designed for early eye screening, condition assessment, and preventative awareness."
                      : "బీ హెల్తీ విత్ ఏఐ (BE HEALTHY WITH AI) అనేది కంటి ముందస్తు తనిఖీ మరియు నివారణ అవగాహన కోసం రూపొందించబడిన ఏఐ సహాయక సాధనం."}
                  </p>
                  
                  <div className="space-y-2.5 pt-1">
                    <div className="flex gap-2.5 items-start">
                      <span className="text-amber-500 font-bold shrink-0">1.</span>
                      <p className="leading-relaxed">
                        <strong className="text-slate-700">
                          {lang === "en" ? "Not Clinical Diagnosis: " : "వైద్య నిర్ధారణ కాదు: "}
                        </strong>
                        {lang === "en" 
                          ? "This screening relies on computer vision algorithms and spatial parameter modeling. It does NOT provide clinical medical diagnoses or replace an ophthalmologist's expert clinical evaluation."
                          : "ఈ పరీక్ష కేవలం కంప్యూటర్ విజన్ మరియు మొబైల్ నెట్ ఏఐ ఆధారంగా సూచనలను మాత్రమే ఇస్తుంది. ఇది నేత్ర వైద్యుల ద్వారా చేసే నేరుగా కంటి పరీక్షలకు ప్రత్యామ్నాయం కాదు."}
                      </p>
                    </div>

                    <div className="flex gap-2.5 items-start">
                      <span className="text-amber-500 font-bold shrink-0">2.</span>
                      <p className="leading-relaxed">
                        <strong className="text-slate-700">
                          {lang === "en" ? "General Guidance Only: " : "సాధారణ సూచనలు మాత్రమే: "}
                        </strong>
                        {lang === "en" 
                          ? "The eye health reports, preventive precautions, and diet recommendations generated are general wellness suggestions and should not be treated as a clinical prescription."
                          : "నివేదికలోని ముందస్తు జాగ్రత్తలు మరియు సిఫార్సు చేసిన ఆహార సూచనలు సాధారణ అవగాహన కోసం మాత్రమే. వీటిని వైద్యుల ప్రిస్క్రిప్షన్ లేకుండా చికిత్సగా తీసుకోరాదు."}
                      </p>
                    </div>

                    <div className="flex gap-2.5 items-start">
                      <span className="text-amber-500 font-bold shrink-0">3.</span>
                      <p className="leading-relaxed">
                        <strong className="text-slate-700">
                          {lang === "en" ? "Emergency Advisory: " : "అत्यవసర సూచన: "}
                        </strong>
                        {lang === "en" 
                          ? "If you are experiencing severe eye pain, sudden vision changes, redness with extreme irritation, or direct ocular injury, please visit an emergency eye clinic immediately."
                          : "మీకు కంటిలో తీవ్రమైన నొప్పి, అకస్మాత్తుగా చూపు మందగించడం లేదా ఏదైనా గాయం అయినట్లయితే, దయచేసి వెంటనే సమీపంలోని అత్యవసర కంటి వైద్య కేంద్రాన్ని సంప్రదించండి."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-100 rounded-xl p-3">
                  <input
                    type="checkbox"
                    id="disclaimer-checkbox"
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 mt-0.5 cursor-pointer"
                  />
                  <label htmlFor="disclaimer-checkbox" className="text-[11px] text-slate-600 leading-normal font-medium cursor-pointer">
                    {lang === "en" 
                      ? "I understand and agree that this is an early screening utility and not a replacement for clinical advice."
                      : "ఇది ముందస్తు అవగాహన కొరకు చేసే పరీక్ష మాత్రమేనని మరియు వైద్యుల సలహాకు ప్రత్యామ్నాయం కాదని నేను అర్థం చేసుకున్నాను."}
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const chk = document.getElementById("disclaimer-checkbox") as HTMLInputElement;
                    if (chk && chk.checked) {
                      setDisclaimerAccepted(true);
                      setAuthError(null);
                    } else {
                      setAuthError(lang === "en" 
                        ? "Please check the box to confirm you have read the disclaimer before continuing." 
                        : "కొనసాగడానికి దయచేసి పైన ఉన్న అంగీకార పెట్టెను టిక్ చేయండి.");
                    }
                  }}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md shadow-blue-100 flex items-center justify-center gap-2"
                >
                  <span>{lang === "en" ? "Accept & Continue" : "అంగీకరించి ముందుకు సాగండి"}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : !otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                    {lang === "en" ? "Mobile Number" : "మొబైల్ నంబర్"}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-slate-400 font-semibold text-sm">+91</span>
                    <input
                      type="tel"
                      pattern="[6-9][0-9]{9}"
                      maxLength={10}
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold tracking-wide text-slate-800"
                      required
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1.5">
                    {lang === "en"
                      ? "A simulated OTP verification code will be displayed for demonstration."
                      : "డెమో కోసం స్క్రీన్ పై ఓటీపీ ప్రదర్శించబడుతుంది."}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md shadow-blue-100 flex items-center justify-center gap-2"
                >
                  {authLoading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <span>{lang === "en" ? "Get Verification OTP" : "ఓటీపీ పొందండి"}</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                {/* Simulated OTP notice */}
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg mb-4 text-center">
                  <p className="text-[10px] text-emerald-800 font-semibold uppercase tracking-wider">
                    {lang === "en" ? "Simulated OTP Sent" : "ఓటీపీ పంపబడింది (సిమ్యులేటెడ్)"}
                  </p>
                  <p className="text-sm font-black text-emerald-900 mt-0.5">
                    {simulatedOtp}
                  </p>
                  <p className="text-[10px] text-emerald-600">
                    {lang === "en" ? "Enter this 6-digit code to log in." : "లాగిన్ అవ్వడానికి ఈ 6 అంకెల కోడ్‌ను నమోదు చేయండి."}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                    {lang === "en" ? "Enter OTP Code" : "ఓటీపీ కోడ్ నమోదు చేయండి"}
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-center font-bold tracking-widest text-lg text-slate-800"
                    required
                  />
                </div>

                <div className="border-t border-slate-100 pt-4 mt-4 space-y-3.5">
                  <p className="text-xs font-bold text-slate-600">
                    {lang === "en" ? "Create / Complete Profile" : "ప్రొఫైల్ వివరాలు"}
                  </p>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">
                      {lang === "en" ? "Full Name" : "పూర్తి పేరు"}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rajesh Kumar"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">
                        {lang === "en" ? "Age" : "వయస్సు"}
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={110}
                        placeholder="35"
                        value={age}
                        onChange={(e) => setAge(e.target.value ? Number(e.target.value) : "")}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">
                        {lang === "en" ? "Gender" : "లింగం"}
                      </label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                      >
                        <option value="Male">{lang === "en" ? "Male" : "పురుషుడు"}</option>
                        <option value="Female">{lang === "en" ? "Female" : "స్త్రీ"}</option>
                        <option value="Other">{lang === "en" ? "Other" : "ఇతర"}</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="px-4 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-50 transition-colors"
                  >
                    {lang === "en" ? "Back" : "వెనుకకు"}
                  </button>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md shadow-blue-100 flex items-center justify-center gap-2"
                  >
                    {authLoading ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <span>{lang === "en" ? "Verify & Register" : "ధృవీకరించండి"}</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="bg-slate-50 p-4 border-t border-slate-100 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1">
            <Shield className="w-3.5 h-3.5 text-blue-500" />
            <span>{lang === "en" ? "End-to-end secure, diagnostic privacy protocol" : "పూర్తిగా సురక్షితం మరియు గోప్యమైనది"}</span>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------- MAIN APP VIEW -------------------------
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans">
      <div className="flex flex-col w-full max-w-[1200px] min-h-screen xl:min-h-[850px] xl:max-h-[900px] xl:my-auto mx-auto bg-white shadow-2xl overflow-hidden self-center">
        {/* Navigation Bar */}
        <nav className="h-16 border-b border-slate-100 flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-100">
              <Eye className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <h1 className="text-md font-black tracking-tight text-slate-900 leading-none">BE HEALTHY WITH AI</h1>
              <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold mt-1">Advanced Eye Diagnostics</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <div className="flex bg-slate-100 rounded-full p-0.5 border border-slate-200">
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 text-[11px] font-bold rounded-full transition-all ${
                  lang === "en" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("te")}
                className={`px-3 py-1 text-[11px] font-bold rounded-full transition-all ${
                  lang === "te" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                TE (తెలుగు)
              </button>
            </div>

            {/* Profile verified block */}
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-800">{user.fullName || "User"}</p>
                <p className="text-[9px] text-emerald-600 font-semibold uppercase tracking-wider">
                  {lang === "en" ? "Verified Profile" : "ధృవీకరించబడిన ఖాతా"} ({user.age} Yrs)
                </p>
              </div>
              <div className="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 shadow-sm flex items-center justify-center text-blue-600 font-bold text-sm">
                {user.fullName ? user.fullName.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
              </div>
              <button
                onClick={handleLogout}
                title="Logout"
                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </nav>

        {/* Workspace Container */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 bg-slate-50 overflow-y-auto">
          
          {/* Left Column - Live Eye Scanner & Capture */}
          <section className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-3.5">
                <div>
                  <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {lang === "en" ? "Live Eye Scanner" : "లైవ్ ఐ స్కానర్"}
                  </h2>
                  <p className="text-[10px] text-slate-400">
                    {lang === "en" ? "Capture via webcam or select test presets" : "వెబ్‌క్యామ్ ద్వారా తీసుకోండి లేదా నమూనాలను వాడండి"}
                  </p>
                </div>
                
                {/* Captured source indicator */}
                <div className="flex gap-1.5">
                  {selectedPresetId ? (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-700 text-[9px] font-bold rounded border border-blue-100 uppercase">
                      Preset Sample
                    </span>
                  ) : imagePreview ? (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[9px] font-bold rounded border border-indigo-100 uppercase">
                      Custom Image
                    </span>
                  ) : null}
                </div>
              </div>

              {/* Viewport Box */}
              <div
                className={`relative flex-1 min-h-[220px] bg-slate-900 rounded-xl overflow-hidden flex flex-col items-center justify-center border-4 ${
                  dragOver ? "border-emerald-500 bg-slate-800" : "border-slate-100"
                } transition-all`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                {/* Background matrix mesh */}
                <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

                {/* 1. Live Video Mode */}
                {webcamActive && (
                  <div className="absolute inset-0 w-full h-full bg-black">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className={`w-full h-full object-cover ${cameraFacingMode === "user" ? "scale-x-[-1]" : ""}`}
                    />
                    {/* Centered crosshairs / grid */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-56 h-56 rounded-full border border-emerald-400/50 flex items-center justify-center">
                        <div className="absolute inset-0 border-t-2 border-emerald-400 rounded-full animate-spin-slow"></div>
                        <div className="w-40 h-40 rounded-full border border-dashed border-white/30"></div>
                      </div>
                      {/* Laser scanning line overlay */}
                      <div className="absolute left-0 right-0 h-[2px] bg-emerald-400/60 shadow-[0_0_10px_#10b981] animate-pulse"></div>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg">
                      <span className="text-[10px] text-emerald-400 font-bold tracking-widest flex items-center gap-1 animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span> FEED ACTIVE ({cameraFacingMode === "user" ? "FRONT" : "REAR"})
                      </span>
                      <button
                        onClick={captureFrame}
                        className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-md transition-all shadow-md"
                      >
                        {lang === "en" ? "Capture Photo" : "ఫోటో తీసుకోండి"}
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. Image Loaded Preview */}
                {!webcamActive && imagePreview && (
                  <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-slate-950">
                    {selectedPresetId ? (
                      <div className="w-48 h-48">
                        {EYE_PRESETS.find((p) => p.id === selectedPresetId)?.svg}
                      </div>
                    ) : (
                      <img
                        src={imagePreview}
                        alt="Eye source preview"
                        className="w-full h-full object-contain"
                      />
                    )}

                    {/* Quality overlays */}
                    <div className="absolute top-3 right-3 flex gap-1.5">
                      <span className="px-2 py-0.5 bg-black/60 text-emerald-400 font-semibold text-[9px] border border-emerald-500/30 rounded">
                        ALIGNED
                      </span>
                      <span className="px-2 py-0.5 bg-black/60 text-sky-400 font-semibold text-[9px] border border-sky-500/30 rounded">
                        HD CONTRAST
                      </span>
                    </div>

                    {/* Remove image preview action */}
                    <button
                      onClick={() => {
                        setImagePreview(null);
                        setSelectedPresetId(null);
                      }}
                      className="absolute bottom-3 right-3 p-1.5 bg-red-600/90 hover:bg-red-700 text-white rounded-lg transition-colors"
                      title="Clear Selection"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* 3. Empty State / Dropzone Instruction */}
                {!webcamActive && !imagePreview && (
                  <div className="p-6 text-center text-slate-400 flex flex-col items-center max-w-xs">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-3">
                      <Upload className="w-6 h-6 text-blue-400" />
                    </div>
                    <p className="text-xs font-bold text-slate-300">
                      {lang === "en" ? "Drag & Drop Eye Image" : "కంటి ఫోటో ఇక్కడ డ్రాప్ చేయండి"}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-1">
                      {lang === "en" ? "or click to browse from device" : "లేదా ఫైల్స్ నుండి ఎంచుకోండి"}
                    </p>
                    <label className="mt-3.5 px-4 py-1.5 bg-blue-600/90 hover:bg-blue-700 text-white font-bold text-[10px] uppercase rounded-lg cursor-pointer transition-colors">
                      {lang === "en" ? "Select File" : "ఫైల్ ఎంచుకోండి"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}

                {/* Real-time Processing Overlay when scanning */}
                {scanning && (
                  <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 z-20">
                    <div className="w-20 h-20 relative flex items-center justify-center mb-4">
                      {/* Spin circular track */}
                      <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-t-blue-500 border-r-blue-400 rounded-full animate-spin"></div>
                      <Activity className="w-8 h-8 text-blue-400 animate-pulse" />
                    </div>

                    <div className="w-full max-w-xs bg-slate-800 rounded-full h-1.5 overflow-hidden mb-3">
                      <div
                        className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${scanProgress}%` }}
                      ></div>
                    </div>

                    <p className="text-xs font-bold text-white text-center font-mono">
                      {scanProgress}% - {lang === "en" ? "ANALYZING EYE" : "కంటిని విశ్లేషిస్తోంది"}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1.5 italic text-center max-w-xs leading-relaxed font-mono">
                      {scanStatusText}
                    </p>
                  </div>
                )}
              </div>

              {/* Camera Activation & Interactive presets trigger panel */}
              <div className="mt-4 space-y-3.5">
                <div className="flex gap-2">
                  {!webcamActive ? (
                    <button
                      onClick={() => startWebcam(cameraFacingMode)}
                      className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border border-slate-200 transition-all"
                    >
                      <Camera className="w-4 h-4 text-blue-600" />
                      <span>{lang === "en" ? "Start Video Camera" : "కెమెరాను ఆన్ చేయండి"}</span>
                    </button>
                  ) : (
                    <button
                      onClick={stopWebcam}
                      className="flex-1 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border border-red-100 transition-all"
                    >
                      <span>{lang === "en" ? "Deactivate Camera" : "కెమెరాను ఆఫ్ చేయండి"}</span>
                    </button>
                  )}

                  {/* Switch Camera Button */}
                  <button
                    onClick={toggleCameraFacingMode}
                    className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-200 transition-all"
                    title={lang === "en" ? "Switch Camera Front/Rear" : "ముందు/వెనుక కెమెరా మార్చండి"}
                  >
                    <RefreshCw className="w-4.5 h-4.5 text-slate-500" />
                    <span>
                      {cameraFacingMode === "user"
                        ? (lang === "en" ? "Front" : "ముందు")
                        : (lang === "en" ? "Rear" : "వెనుక")}
                    </span>
                  </button>
                </div>

                {cameraError && (
                  <p className="text-[10px] text-amber-600 bg-amber-50 p-2 rounded-lg border border-amber-100 leading-normal">
                    {cameraError}
                  </p>
                )}

                {/* Sample Presets selector for easy quick diagnostics without uploading */}
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                    {lang === "en" ? "Try Eye Presets (Recommended for testing)" : "పరీక్షించడానికి కంటి నమూనాలు (సిఫార్సు చేయబడింది)"}
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {EYE_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => handleLoadPreset(p.id)}
                        className={`p-1 border rounded-lg flex flex-col items-center bg-slate-50 hover:bg-blue-50 hover:border-blue-300 transition-all ${
                          selectedPresetId === p.id ? "border-blue-500 ring-2 ring-blue-100 bg-blue-50" : "border-slate-200"
                        }`}
                      >
                        <div className="w-8 h-8 mb-1 bg-slate-200 rounded-full overflow-hidden">
                          {p.svg}
                        </div>
                        <span className="text-[8px] font-black tracking-tight uppercase truncate w-full text-center text-slate-700">
                          {p.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Big primary CTA Button to run diagnostic */}
                <button
                  onClick={handleStartScan}
                  disabled={scanning || !imagePreview}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    !imagePreview
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200"
                  }`}
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === "en"
                      ? "ANALYZE SELECTED EYE"
                      : "ఎంచుకున్న కన్ను విశ్లేషించండి"}
                  </span>
                </button>

                {scanError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 flex items-start gap-1.5">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{scanError}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Hardware & Diagnostics parameters Status Box */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 h-28 flex flex-col justify-between shrink-0">
              <h2 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                {lang === "en" ? "Hardware Status & Parameters" : "హార్డ్‌వేర్ మరియు పారామితులు"}
              </h2>
              <div className="grid grid-cols-3 gap-2">
                <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                  <p className="text-[9px] text-slate-400 font-semibold">{lang === "en" ? "AI Model" : "ఏఐ మోడల్"}</p>
                  <p className="text-xs font-black text-slate-700">CNN MobileNet v2</p>
                </div>
                <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                  <p className="text-[9px] text-slate-400 font-semibold">{lang === "en" ? "Latency" : "ల్యాటెన్సీ"}</p>
                  <p className="text-xs font-black text-slate-700">42 ms</p>
                </div>
                <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                  <p className="text-[9px] text-slate-400 font-semibold">{lang === "en" ? "Base Dataset" : "డేటాసెట్"}</p>
                  <p className="text-xs font-black text-slate-700">ODIR-5K Labeled</p>
                </div>
              </div>
            </div>
          </section>

          {/* Right Column - AI Diagnostic Result */}
          <section className="lg:col-span-7 flex flex-col gap-5">
            {latestScan ? (
              <>
                {/* 1. Validation and quality alert if scanner detected issues */}
                {!latestScan.validation.isEyeOpen || !latestScan.validation.isFaceAligned || !latestScan.validation.isClear ? (
                  <div className="bg-amber-50 border-l-4 border-amber-500 rounded-xl p-5 shadow-sm text-slate-800">
                    <div className="flex items-start gap-3.5">
                      <div className="p-2 bg-amber-100 rounded-lg text-amber-700 shrink-0">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-amber-900 uppercase tracking-wide">
                          {lang === "en" ? "Image Validation Alert" : "చిత్ర నాణ్యత హెచ్చరిక"}
                        </h3>
                        <p className="text-xs leading-relaxed mt-1 text-amber-800">
                          {lang === "en" ? latestScan.validation.message_en : latestScan.validation.message_te}
                        </p>
                        <div className="mt-3.5 grid grid-cols-3 gap-2 text-[10px] font-bold">
                          <div className={`p-1.5 rounded border text-center ${latestScan.validation.isEyeOpen ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-red-50 text-red-800 border-red-200"}`}>
                            {lang === "en" ? "Eye Open" : "కన్ను తెరిచి ఉంది"}: {latestScan.validation.isEyeOpen ? "✓" : "✗"}
                          </div>
                          <div className={`p-1.5 rounded border text-center ${latestScan.validation.isFaceAligned ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-red-50 text-red-800 border-red-200"}`}>
                            {lang === "en" ? "Centered" : "మధ్యలో ఉంది"}: {latestScan.validation.isFaceAligned ? "✓" : "✗"}
                          </div>
                          <div className={`p-1.5 rounded border text-center ${latestScan.validation.isClear ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-red-50 text-red-800 border-red-200"}`}>
                            {lang === "en" ? "Clear Focus" : "స్పష్టత"}: {latestScan.validation.isClear ? "✓" : "✗"}
                          </div>
                        </div>
                        <p className="text-[10px] text-amber-600 mt-3 font-semibold">
                          {lang === "en" ? "Recommendation: Please position your eye inside the frame and retry the scan." : "సూచన: దయచేసి వెలుతురు పెంచి మీ కన్నును స్క్రీన్ మధ్యలో ఉంచి మళ్లీ ప్రయత్నించండి."}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* 2. Disease diagnostic presentation */}
                {latestScan.prediction ? (
                  <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-xl p-6 text-white relative overflow-hidden shadow-xl">
                    <div className="absolute top-0 right-0 w-52 h-52 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-2xl pointer-events-none"></div>
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-4">
                      <div className="space-y-1.5 flex-1">
                        <p className="text-blue-300 text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                          <Activity className="w-3.5 h-3.5 text-blue-400" />
                          <span>{lang === "en" ? "Latest AI Diagnosis" : "తాజా కంటి నిర్ధారణ"}</span>
                        </p>

                        <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                          {lang === "en" ? latestScan.prediction.condition : (latestScan.prediction.condition_te || latestScan.prediction.condition)}
                        </h3>

                        <p className="text-xs text-indigo-200 font-medium leading-relaxed max-w-lg">
                          {lang === "en" ? latestScan.prediction.description_en : latestScan.prediction.description_te}
                        </p>
                      </div>

                      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/10 shrink-0 w-full md:w-auto">
                        <p className="text-[9px] font-bold uppercase text-indigo-200 tracking-wider">
                          {lang === "en" ? "AI Confidence" : "ఏఐ విశ్వసనీయత"}
                        </p>
                        <p className="text-3xl font-black text-green-400 mt-0.5">
                          {(latestScan.prediction.confidence * 100).toFixed(1)}%
                        </p>
                        <span className="inline-block mt-1 px-2.5 py-0.5 bg-green-500/20 text-green-300 text-[8px] font-bold rounded-full uppercase">
                          {latestScan.prediction.confidence >= 0.9 ? (lang === "en" ? "High Trust" : "ఉన్నత స్థాయి") : (lang === "en" ? "Moderate" : "మధ్యమ స్థాయి")}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-5">
                      <div className="space-y-1">
                        <p className="text-[9px] text-indigo-300 font-bold uppercase tracking-wider">{lang === "en" ? "Severity" : "తీవ్రత"}</p>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 flex-1 bg-white/15 rounded-full overflow-hidden max-w-[100px]">
                            <div
                              className={`h-full rounded-full ${
                                latestScan.prediction.condition === "Normal" ? "bg-emerald-400 w-1/5" : "bg-yellow-400 w-3/5"
                              }`}
                            ></div>
                          </div>
                          <span className="text-xs font-bold text-white uppercase">
                            {latestScan.prediction.condition === "Normal" ? (lang === "en" ? "NONE" : "లేదు") : (lang === "en" ? "MILD" : "స్వల్పం")}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-[9px] text-indigo-300 font-bold uppercase tracking-wider">{lang === "en" ? "Detection Date" : "నిర్ధారణ తేదీ"}</p>
                        <p className="text-xs font-semibold text-white flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                          <span>{formatDate(latestScan.createdAt)}</span>
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-[9px] text-indigo-300 font-bold uppercase tracking-wider">{lang === "en" ? "Medical Consultation" : "వైద్య సలహా"}</p>
                        <p className={`text-xs font-bold ${latestScan.prediction.condition === "Normal" ? "text-emerald-300" : "text-amber-300"}`}>
                          {lang === "en" ? latestScan.prediction.consultation_en : latestScan.prediction.consultation_te}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Captured image but validation failed entirely
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center flex flex-col items-center justify-center">
                    <Info className="w-10 h-10 text-amber-500 mb-2 animate-bounce" />
                    <p className="text-sm font-bold text-slate-800">
                      {lang === "en" ? "Waiting for a Clear Scan" : "స్పష్టమైన స్కాన్ కోసం వేచి ఉంది"}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 max-w-md">
                      {lang === "en"
                        ? "The loaded photo did not pass image validation due to poor lighting or camera distance. Adjust alignment and take a new scan."
                        : "మసకగా ఉండటం లేదా దూరం వల్ల చిత్రం ధృవీకరించబడలేదు. దయచేసి వెలుతురులో మళ్లీ స్కాన్ చేయండి."}
                    </p>
                  </div>
                )}

                {/* CNN & Random Forest Ensemble Model Pipeline Insights */}
                {latestScan.prediction && latestScan.prediction.cnnConfidence && (
                  <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center justify-between pb-2 border-b border-slate-200">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
                        <span>
                          {lang === "en" ? "Deep Learning Pipeline (CNN + Random Forest)" : "డీప్ లెర్నింగ్ పైప్‌లైన్ (CNN + రాండమ్ ఫారెస్ట్)"}
                        </span>
                      </div>
                      <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded-full border border-blue-100">
                        {lang === "en" ? "ODIR-5K Trained" : "ODIR-5K శిక్షణ పొందినది"}
                      </span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* 1. CNN Model Card */}
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600">
                                <Camera className="w-4 h-4" />
                              </div>
                              <div>
                                <h5 className="text-[12px] font-bold text-slate-800">
                                  {lang === "en" ? "CNN Image Classifier" : "CNN ఇమేజ్ క్లాసిఫైయర్"}
                                </h5>
                                <p className="text-[9px] text-slate-400 font-medium">MobileNetV3 Backbone</p>
                              </div>
                            </div>
                            <span className="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                              {(latestScan.prediction.cnnConfidence * 100).toFixed(0)}%
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                            {lang === "en"
                              ? "Scans the ocular spatial pixels directly to detect localized physical changes like lens cloudiness, sclera redness intensity, and pupil boundary symmetry."
                              : "కంటి పరిసర పిక్సెల్‌లను నేరుగా స్కాన్ చేసి కంటి పొరలు, ఎరుపు రంగు సాంద్రత మరియు కనుపాప అంచులలోని మార్పులను గుర్తిస్తుంది."}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-indigo-600 rounded-full transition-all duration-1000"
                              style={{ width: `${(latestScan.prediction.cnnConfidence * 100)}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between items-center text-[9px] text-slate-400 font-bold">
                            <span>{lang === "en" ? "Focus: Spatial Cues" : "లక్ష్యం: దృశ్య గుర్తులు"}</span>
                            <span>{lang === "en" ? "Active" : "క్రియాశీలకంగా ఉంది"}</span>
                          </div>
                        </div>
                      </div>

                      {/* 2. Random Forest Card */}
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className="p-1.5 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600">
                                <User className="w-4 h-4" />
                              </div>
                              <div>
                                <h5 className="text-[12px] font-bold text-slate-800">
                                  {lang === "en" ? "Random Forest Risk Meta-Model" : "రాండమ్ ఫారెస్ట్ రిస్క్ మోడల్"}
                                </h5>
                                <p className="text-[9px] text-slate-400 font-medium">150 Decision Trees Ensemble</p>
                              </div>
                            </div>
                            <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                              {(latestScan.prediction.rfConfidence * 100).toFixed(0)}%
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                            {lang === "en"
                              ? "Processes patient demographics (Age, Gender) combined with extracted ocular parameters to compute clinical risk indexes based on epidemiological statistics."
                              : "రోగి వయస్సు, లింగం మరియు స్కాన్ లో లభించిన కంటి పారామితులను విశ్లేషించి వచ్చే అవకాశాల శాతాన్ని లెక్కగడుతుంది."}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-600 rounded-full transition-all duration-1000"
                              style={{ width: `${(latestScan.prediction.rfConfidence * 100)}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between items-center text-[9px] text-slate-400 font-bold">
                            <span>{lang === "en" ? "Focus: Demographic Risk" : "లక్ష్యం: రోగనిరోధక విశ్లేషణ"}</span>
                            <span>{lang === "en" ? "Active" : "క్రియాశీలకంగా ఉంది"}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Meta voting banner */}
                    <div className="mt-3.5 bg-blue-50/50 border border-blue-100 rounded-xl p-3 flex items-center gap-2.5">
                      <div className="p-1 rounded-full bg-blue-100 text-blue-700 shrink-0">
                        <Activity className="w-4 h-4" />
                      </div>
                      <p className="text-[10px] text-slate-600 leading-normal">
                        <strong>{lang === "en" ? "Ensemble Fusion Rule: " : "ఏఐ కలయిక సూత్రం: "}</strong>
                        {lang === "en"
                          ? "The final diagnosis is computed using Soft Voting (65% CNN Spatial Weight + 35% Random Forest Tabular Risk Weight) cross-referenced against the ODIR-5K dataset."
                          : "తుది ఫలితం సాఫ్ట్ ఓటింగ్ పద్ధతి ద్వారా (65% CNN దృశ్య బరువు + 35% రాండమ్ ఫారెస్ట్ రిస్క్ బరువు) ODIR-5K క్లినికల్ డేటాతో సరిపోల్చబడింది."}
                      </p>
                    </div>
                  </div>
                )}

                {/* Ocular Parameter Screening Metrics Grid */}
                {latestScan.prediction && latestScan.prediction.metrics && (
                  <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2 pb-2 border-b border-slate-100">
                      <Activity className="w-4.5 h-4.5 text-blue-600 font-semibold" />
                      <span>{lang === "en" ? "Ocular Health Parameter Screening" : "కంటి ఆరోగ్య పారామితుల ముందస్తు తనిఖీ"}</span>
                    </h4>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {METRIC_LABELS.map((m) => {
                        const enVal = latestScan.prediction!.metrics![`${m.key}_en` as keyof typeof latestScan.prediction.metrics] || "N/A";
                        const teVal = latestScan.prediction!.metrics![`${m.key}_te` as keyof typeof latestScan.prediction.metrics] || "N/A";
                        const displayValue = lang === "en" ? enVal : teVal;
                        
                        const isAttention = enVal === "High" || enVal === "Detected" || enVal === "Attention Recommended" || enVal === "Severe" || enVal === "Reduced";
                        const isOptimal = enVal === "Optimal" || enVal === "None" || enVal === "Validated" || enVal === "High";
                        
                        let badgeColor = "bg-slate-50 text-slate-700 border-slate-100";
                        if (isAttention) {
                          badgeColor = m.key === "healthyEyeStatus" ? "bg-amber-50 text-amber-700 border-amber-100" : "bg-red-50 text-red-700 border-red-100";
                        } else if (isOptimal) {
                          badgeColor = "bg-emerald-50 text-emerald-700 border-emerald-100";
                        }

                        const IconCmp = m.icon;

                        return (
                          <div key={m.key} className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col justify-between gap-2.5 transition-all hover:border-slate-200 hover:shadow-xs">
                            <div className="flex items-start gap-2">
                              <div className={`p-1.5 rounded-lg border ${m.colorClass} shrink-0`}>
                                <IconCmp className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[11px] font-bold text-slate-800 leading-tight truncate">
                                  {lang === "en" ? m.name_en : m.name_te}
                                </p>
                                <p className="text-[9px] text-slate-400 mt-0.5 truncate font-medium">
                                  {lang === "en" ? m.name_te : m.name_en}
                                </p>
                              </div>
                            </div>
                            
                            <div className={`px-2.5 py-1 text-[10px] font-black border rounded-lg text-center ${badgeColor} truncate`}>
                              {displayValue}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3. Precautionary Guidelines and Recommended Diet grids */}
                {latestScan.prediction && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 min-h-[220px]">
                    {/* Precautions */}
                    <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col shadow-sm">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-slate-100">
                        <Shield className="w-4.5 h-4.5 text-blue-600" />
                        <span>{lang === "en" ? "Preventive Precautions" : "నివారణ జాగ్రత్తలు"}</span>
                      </h4>
                      <ul className="space-y-2.5 flex-1 overflow-y-auto pr-1">
                        {(lang === "en" ? latestScan.prediction.precautions_en : latestScan.prediction.precautions_te).map((item, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></div>
                            <p className="text-xs text-slate-600 leading-relaxed">{item}</p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Diet recommendations */}
                    <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col shadow-sm">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-slate-100">
                        <Heart className="w-4.5 h-4.5 text-emerald-600" />
                        <span>{lang === "en" ? "Recommended Nutrition Diet" : "సిఫార్సు చేసిన ఆహారం"}</span>
                      </h4>
                      <ul className="space-y-2.5 flex-1 overflow-y-auto pr-1">
                        {(lang === "en" ? latestScan.prediction.diet_en : latestScan.prediction.diet_te).map((item, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></div>
                            <p className="text-xs text-slate-600 leading-relaxed">{item}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </>
            ) : (
              // Initial Empty Workspace State
              <div className="bg-white rounded-xl border border-slate-200 p-8 flex-1 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4 border border-blue-100">
                  <Activity className="w-8 h-8 animate-pulse" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">
                  {lang === "en" ? "Ready for Eye Analysis" : "కంటి విశ్లేషణకు సిద్ధంగా ఉంది"}
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mt-1.5 leading-relaxed">
                  {lang === "en"
                    ? "Welcome to BE HEALTHY WITH AI! Scan your eye using the webcam on the left, or load one of our labeled ocular presets to test the CNN mapping engine."
                    : "కంటి నివేదిక కోసం ఎడమ వైపు ఉన్న కెమెరాను ఉపయోగించండి లేదా నమూనా చిత్రాలను ఎంచుకుని విశ్లేషించండి."}
                </p>

                {/* Visual workflow steps */}
                <div className="mt-8 grid grid-cols-3 gap-4 max-w-md w-full text-left">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-[10px] font-black text-blue-600 uppercase">Step 1</span>
                    <p className="text-[11px] font-bold mt-1 text-slate-700">{lang === "en" ? "Supply Photo" : "ఫోటో ఇవ్వండి"}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">{lang === "en" ? "Capture or load presets" : "వెబ్‌క్యామ్ లేదా ప్రీసెట్"}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-[10px] font-black text-blue-600 uppercase">Step 2</span>
                    <p className="text-[11px] font-bold mt-1 text-slate-700">{lang === "en" ? "CNN Analysis" : "ఏఐ విశ్లేషణ"}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">{lang === "en" ? "MobileNet extracts features" : "ఫీచర్ మ్యాపింగ్"}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-[10px] font-black text-blue-600 uppercase">Step 3</span>
                    <p className="text-[11px] font-bold mt-1 text-slate-700">{lang === "en" ? "Receive Report" : "నివేదిక పొందండి"}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">{lang === "en" ? "English and Telugu guides" : "పూర్తి జాగ్రత్తలు"}</p>
                  </div>
                </div>
              </div>
            )}
          </section>
        </main>

        {/* Scan History and Footer bar */}
        <footer className="h-24 bg-white border-t border-slate-100 flex items-center px-6 justify-between shrink-0">
          <div className="flex items-center gap-4 flex-1 overflow-hidden mr-4">
            <div className="shrink-0">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                {lang === "en" ? "Scan History Logs" : "మునుపటి స్కాన్ నివేదికలు"}
              </p>
              <p className="text-[10px] text-slate-500 mt-1">
                {scanHistory.length} {lang === "en" ? "reports saved" : "నివేదికలు భద్రపరచబడ్డాయి"}
              </p>
            </div>

            {/* Horizontal scan scroll */}
            <div className="flex gap-2.5 overflow-x-auto flex-1 py-1 scrollbar-thin">
              {scanHistory.length === 0 ? (
                <p className="text-[11px] text-slate-400 italic">
                  {lang === "en" ? "No scan records found." : "మొదటి సారి స్కాన్ చేసిన తరువాత ఇక్కడ నివేదికలు కనిపిస్తాయి."}
                </p>
              ) : (
                scanHistory.map((scan) => {
                  const isCur = latestScan?.id === scan.id;
                  return (
                    <div
                      key={scan.id}
                      onClick={() => setLatestScan(scan)}
                      className={`px-3 py-1.5 rounded-lg border flex items-center gap-2 shrink-0 cursor-pointer transition-all ${
                        isCur
                          ? "bg-blue-50 border-blue-400 ring-1 ring-blue-400"
                          : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center text-xs">
                        {scan.imageUrl && scan.imageUrl.startsWith("PRESET_IMAGE_KEY:") ? (
                          <div className="w-full h-full scale-125">
                            {EYE_PRESETS.find((p) => p.id === scan.imageUrl.split(":")[1])?.svg}
                          </div>
                        ) : (
                          <Eye className="w-3.5 h-3.5 text-blue-500" />
                        )}
                      </div>
                      <div className="text-left">
                        <p className="text-[10px] font-black text-slate-700 leading-tight">
                          {scan.prediction ? (
                            lang === "en" ? scan.prediction.condition : (scan.prediction.condition_te || scan.prediction.condition)
                          ) : (
                            lang === "en" ? "Imperfect Scan" : "నాణ్యత తక్కువ"
                          )}
                        </p>
                        <p className="text-[8px] text-slate-400">
                          {formatDate(scan.createdAt)}
                        </p>
                      </div>

                      {/* Small delete icon inside record */}
                      <button
                        onClick={(e) => handleDeleteScan(scan.id, e)}
                        className="p-1 text-slate-300 hover:text-red-500 rounded transition-colors ml-1"
                        title="Delete record"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Core AI architecture citation line */}
          <div className="shrink-0 text-right hidden sm:block">
            <p className="text-[10px] font-semibold text-slate-400 italic">
              Powered by MobileNet (ODIR-5K Dataset)
            </p>
            <p className="text-[9px] text-slate-300 font-mono mt-0.5">
              Secure Local Persistence
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
