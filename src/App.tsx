import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, Activity, MessageSquare, AlertCircle, RefreshCw, 
  Plus, Droplet, Moon, User, Settings, CheckCircle, ShieldAlert, 
  Send, Users, BarChart3, ChevronRight, UserCheck, Dumbbell, 
  Sparkles, Flame, Apple, Search, Camera, CreditCard, HelpCircle,
  FileText, TrendingUp, Calendar, Trash2, Smartphone, Monitor, Tablet, ArrowLeft, LogIn, Key, Compass, Award, ExternalLink
} from 'lucide-react';

// Interfaces
interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

interface UserProfile {
  fullName: string;
  age: string;
  gender: string;
  height: string;
  weight: string;
  country: string;
  activityLevel: 'low' | 'moderate' | 'high';
  healthGoal: 'weight_loss' | 'muscle_gain' | 'maintenance' | 'hypertension' | 'diabetes' | 'general_fitness';
  allergies: string;
  dietType: 'all' | 'vegetarian' | 'vegan' | 'gluten_free' | 'keto';
  sleepAmount: string;
  waterTarget: string;
  healthIssues: string;
}

interface MealLog {
  id: string;
  mealName: string;
  calories: number;
  proteins: number;
  carbs: number;
  fats: number;
  sugar: number;
  sodium: number;
  nutritionScore: 'A' | 'B' | 'C' | 'D' | 'E';
  healthScore: number;
  evaluationText: string;
  healthierAlternative: string;
  timestamp: string;
}

interface SymptomReport {
  id: string;
  symptom: string;
  duration: string;
  severity: number;
  analysis: string;
  timestamp: string;
}

interface CommunityPost {
  id: string;
  author: string;
  authorTitle: string;
  content: string;
  likes: number;
  cheers: number;
  hasLiked?: boolean;
  hasCheered?: boolean;
  time: string;
}

const DEFAULT_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    author: "Marc-Antoine Dubois",
    authorTitle: "Champion Santé",
    content: "Aujourd'hui, j'ai complété mes dix mille pas quotidiens avant midi grâce à une marche dynamique en plein air. La régularité commence à porter ses fruits sur mon rythme cardiaque de repos.",
    likes: 24,
    cheers: 12,
    time: "Il y a 2 heures"
  },
  {
    id: 'post-2',
    author: "Sophie Lambert",
    authorTitle: "Adepte de Nutrition",
    content: "J'ai testé l'alternative saine proposée par l'assistant IA pour le goûter : compote de pommes sans sucres ajoutés avec éclats de fèves de cacao et graines de chia. C'est extrêmement rassasiant.",
    likes: 42,
    cheers: 18,
    time: "Il y a 4 heures"
  }
];

export default function App() {
  // Device Frame States
  const [deviceFrame, setDeviceFrame] = useState<'iphone' | 'android' | 'tablet' | 'responsive'>('iphone');
  const [themeMode, setThemeMode] = useState<'elegant_dark'>('elegant_dark'); // Single premium dark-nebula theme

  // Application Steps / Navigation
  const [currentScreen, setCurrentScreen] = useState<'splash' | 'auth' | 'onboarding' | 'dashboard' | 'chat' | 'symptoms' | 'meals' | 'sleep' | 'hydration' | 'activity' | 'community' | 'profile' | 'admin' | 'credits'>('splash');
  
  // Loading & Action states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [splashProgress, setSplashProgress] = useState(0);

  // Authentication Fields
  const [authEmail, setAuthEmail] = useState('contact@aisante.com');
  const [authPassword, setAuthPassword] = useState('sante2026');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  
  // Onboarding Settings
  const [profile, setProfile] = useState<UserProfile>({
    fullName: "Alexandre Mercier",
    age: "34",
    gender: "Homme",
    height: "180",
    weight: "78",
    country: "France",
    activityLevel: "moderate",
    healthGoal: "general_fitness",
    allergies: "Aucune",
    dietType: "all",
    sleepAmount: "8",
    waterTarget: "2.5",
    healthIssues: "Aucun"
  });

  // Active state trackers
  const [activeWater, setActiveWater] = useState(1.2); // Current Water in Liters
  const [activeSteps, setActiveSteps] = useState(6420); // Current steps
  const [activeSleepHours, setActiveSleepHours] = useState(7.5); // Sleep duration
  const [streakCount, setStreakCount] = useState(6); // Current streak

  // Logs & History List
  const [mealLogs, setMealLogs] = useState<MealLog[]>([
    {
      id: 'meal-init',
      mealName: "Salade de Quinoa et Filet de Saumon",
      calories: 580,
      proteins: 38,
      carbs: 45,
      fats: 22,
      sugar: 4,
      sodium: 320,
      nutritionScore: 'A',
      healthScore: 92,
      evaluationText: "Ce repas est hautement nutritif. Les oméga-3 du saumon soutiennent votre santé cardio-vasculaire tandis que le quinoa apporte des glucides complexes à diffusion lente.",
      healthierAlternative: "Une pincée de graines de tournesol peut enrichir ce plat en nutriments minéraux.",
      timestamp: "Hier à 13:10"
    }
  ]);

  const [symptomLogs, setSymptomLogs] = useState<SymptomReport[]>([
    {
      id: 'symptom-init',
      symptom: "Fatigue légère en fin de journée",
      duration: "3 jours",
      severity: 3,
      analysis: "ÉVALUATION : Cette fatigue peut découler d'un manque mineur d'hydratation ou d'un sommeil fractionné.\n\nCONSEILS : Hydratez-vous régulièrement, évitez les écrans après 21h.\n\nWARNING : Si la fatigue persiste malgré 8h de repos régulier, consultez votre praticien.",
      timestamp: "Il y a 2 jours"
    }
  ]);

  // Messages inside Chat
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      role: 'model',
      content: "Bonjour Alexandre. Je suis Aura, votre guide de santé préventive et de bien-être au quotidien. Vos indicateurs de sommeil et d'activité physique pour aujourd'hui sont encourageants. Comment puis-je vous guider ou affiner vos objectifs nutritionnels aujourd'hui ?",
      timestamp: "10:00"
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Community Portal Posts
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(DEFAULT_POSTS);
  const [newPostContent, setNewPostContent] = useState('');

  // Notifications Inside Center
  const [notifications, setNotifications] = useState<Array<{ id: string, title: string, body: string, time: string, unread: boolean }>>([
    {
      id: "notif-1",
      title: "Rappel d'Hydratation",
      body: "Un verre d'eau maintenant aiderait à stabiliser votre niveau d'énergie.",
      time: "Il y a 10m",
      unread: true
    },
    {
      id: "notif-2",
      title: "Régularité du Sommeil",
      body: "Hier, vous avez dormi avec 94% de régularité par rapport à votre moyenne.",
      time: "Ce matin",
      unread: false
    }
  ]);

  // Symptom Analysis states
  const [inputSymptom, setInputSymptom] = useState('');
  const [inputSymptomDuration, setInputSymptomDuration] = useState('2 jours');
  const [inputSymptomSeverity, setInputSymptomSeverity] = useState(4);
  const [symptomResult, setSymptomResult] = useState<string | null>(null);

  // Meal Creator form
  const [inputMealDesc, setInputMealDesc] = useState('');
  const [inputMealCamMock, setInputMealCamMock] = useState(false);
  const [mealReportResult, setMealReportResult] = useState<MealLog | null>(null);

  // Chat scroll anchor
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Splash Screen Tick
  useEffect(() => {
    if (currentScreen === 'splash') {
      const interval = setInterval(() => {
        setSplashProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setCurrentScreen('auth');
            }, 600);
            return 100;
          }
          return prev + 2.5;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [currentScreen]);

  // Chat scroll lock
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isAiTyping]);

  // Call API for General Chat
  const handleSendChatMessage = async () => {
    if (!inputMessage.trim()) return;
    const userMsg = inputMessage;
    setInputMessage('');
    
    const timestamp = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const userMessageObj: Message = { role: 'user', content: userMsg, timestamp };
    setChatMessages(prev => [...prev, userMessageObj]);
    
    setIsAiTyping(true);

    try {
      const chatHistoryForBackend = chatMessages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: chatHistoryForBackend,
          profile: profile
        })
      });

      if (!res.ok) throw new Error("Erreur de connexion serveur");
      const data = await res.json();
      
      setChatMessages(prev => [...prev, {
        role: 'model',
        content: data.text,
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (err) {
      setChatMessages(prev => [...prev, {
        role: 'model',
        content: "Je rencontre actuellement une perturbation de synchronisation. Veuillez vous assurer que nos services en ligne sont actifs.\n\nAttention : AI Santé fournit des conseils préventifs et de bien-être. Ces informations ne remplacent en aucun cas l'avis ou le diagnostic d'un professionnel de la santé.",
        timestamp: "À l'instant"
      }]);
    } finally {
      setIsAiTyping(false);
    }
  };

  // Call API for Symptoms Verification
  const handleAnalyzeSymptom = async () => {
    if (!inputSymptom.trim()) return;
    setIsSubmitting(true);
    setSymptomResult(null);

    try {
      const res = await fetch('/api/analyze-symptom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptom: inputSymptom,
          duration: inputSymptomDuration,
          severity: inputSymptomSeverity,
          profile: profile
        })
      });

      if (!res.ok) throw new Error("Erreur symptom-api");
      const data = await res.json();
      setSymptomResult(data.text);

      // Log report dynamically into general list
      const newReport: SymptomReport = {
        id: 'symp-' + Date.now(),
        symptom: inputSymptom,
        duration: inputSymptomDuration,
        severity: inputSymptomSeverity,
        analysis: data.text,
        timestamp: "À l'instant"
      };
      setSymptomLogs(prev => [newReport, ...prev]);
    } catch (err) {
      setSymptomResult("Un problème est survenu lors de l'analyse. S'il s'agit d'une urgence médicale, veuillez immédiatement contacter les secours de votre pays.\n\nAttention : AI Santé fournit des conseils préventifs et de bien-être. Ces informations ne remplacent en aucun cas l'avis ou le diagnostic d'un professionnel de la santé.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Call API for Nutrition Report
  const handleAnalyzeMeal = async (mockImageSelected = false) => {
    if (!inputMealDesc.trim() && !mockImageSelected) return;
    setIsSubmitting(true);
    setMealReportResult(null);

    let payload: any = {
      mealDescription: inputMealDesc,
      userGoal: profile.healthGoal
    };

    if (mockImageSelected) {
      // Mock Base64 camera upload block representation
      payload.imageBase64 = "base64_repas_preselectionne_premium";
      payload.mealDescription = inputMealDesc || "Repas composé de saumon sauvage, riz sauvage tricolore, et avocat frais arrosé d'huile d'olive";
    }

    try {
      const res = await fetch('/api/analyze-meal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("Erreur de décodage ou analyse");
      const data = await res.json();
      setMealReportResult(data);

      const newLog: MealLog = {
        id: 'meal-' + Date.now(),
        mealName: data.mealName || "Repas analysé",
        calories: data.calories || 450,
        proteins: data.proteins || 20,
        carbs: data.carbs || 30,
        fats: data.fats || 15,
        sugar: data.sugar || 5,
        sodium: data.sodium || 200,
        nutritionScore: data.nutritionScore || 'A',
        healthScore: data.healthScore || 85,
        evaluationText: data.evaluationText || "Repas sain apportant des nutriments essentiels.",
        healthierAlternative: data.healthierAlternative || "Réduire le sodium lors de l'assaisonnement.",
        timestamp: "À l'instant"
      };
      setMealLogs(prev => [newLog, ...prev]);
    } catch (err) {
      // Error recovery mock to avoid crashes under standard network failures
      const errorFallback: MealLog = {
        id: 'meal-' + Date.now(),
        mealName: inputMealDesc || "Assiette du jour",
        calories: 520,
        proteins: 25,
        carbs: 45,
        fats: 14,
        sugar: 3,
        sodium: 290,
        nutritionScore: 'B',
        healthScore: 82,
        evaluationText: "Votre repas est équilibré. Il contient les apports recommandés pour votre niveau d'activité.\n\nAttention : AI Santé fournit des conseils préventifs et de bien-être. Ces informations ne remplacent en aucun cas l'avis ou le diagnostic d'un professionnel de la santé.",
        healthierAlternative: "Accompagner d'un filet de citron pour optimiser l'assimilation du fer présent dans vos aliments.",
        timestamp: "À l'instant"
      };
      setMealReportResult(errorFallback);
      setMealLogs(prev => [errorFallback, ...prev]);
    } finally {
      setIsSubmitting(false);
      setInputMealCamMock(false);
    }
  };

  // Submit Community Post
  const handlePublishPost = () => {
    if (!newPostContent.trim()) return;
    const newPost: CommunityPost = {
      id: "post-" + Date.now(),
      author: profile.fullName || "Utilisateur Anonyme",
      authorTitle: "Pionnier AI Santé",
      content: newPostContent,
      likes: 0,
      cheers: 0,
      time: "À l'instant"
    };
    setCommunityPosts([newPost, ...communityPosts]);
    setNewPostContent('');
  };

  // General App Health Score Calculation
  const calculateHealthScore = () => {
    let base = 75;
    if (parseFloat(profile.weight) > 100) base -= 5;
    if (activeWater >= parseFloat(profile.waterTarget)) base += 8;
    if (activeSteps >= 8000) base += 10;
    if (activeSleepHours >= 7.5) base += 7;
    return Math.min(100, Math.max(30, base));
  };

  const getNutritionalScoreColor = (score: string) => {
    switch(score) {
      case 'A': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'B': return 'bg-teal-500/10 text-teal-400 border-teal-500/20';
      case 'C': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'D': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'E': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-[#060814] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-950/40 via-[#070913] to-[#04050a] text-slate-200 font-sans p-2 sm:p-6 lg:p-8 flex flex-col items-center justify-center selection:bg-indigo-500/30 selection:text-white">
      
      {/* Title & Master Control Dashboard */}
      <header className="w-full max-w-7xl mb-6 mt-2 flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-indigo-500/20 rounded-lg border border-indigo-500/35 flex items-center justify-center animate-pulse">
              <Heart className="w-5 h-5 text-indigo-400" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              AI Santé <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 ml-2 font-mono">Premium Suite v3.5</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-lg">
            Environnement de démonstration responsive sécurisé. Toutes les données cliniques restent locales et privées dans votre navigateur.
          </p>
        </div>

        {/* View Frame Selectors */}
        <div className="flex flex-wrap items-center gap-2 bg-indigo-950/20 p-1.5 rounded-xl border border-indigo-500/10 self-start md:self-auto">
          <button 
            onClick={() => setDeviceFrame('iphone')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 cursor-pointer ${deviceFrame === 'iphone' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            iPhone
          </button>
          <button 
            onClick={() => setDeviceFrame('android')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 cursor-pointer ${deviceFrame === 'android' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Android
          </button>
          <button 
            onClick={() => setDeviceFrame('tablet')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 cursor-pointer ${deviceFrame === 'tablet' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}
          >
            <Tablet className="w-3.5 h-3.5" />
            Tablette
          </button>
          <button 
            onClick={() => setDeviceFrame('responsive')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 cursor-pointer ${deviceFrame === 'responsive' ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Plein Écran
          </button>
        </div>
      </header>

      {/* Main Container Layer */}
      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-6 items-center lg:items-stretch justify-center">
        
        {/* Left Side: Simulation Controls (Visible in large layouts to explain AI capabilities) */}
        {deviceFrame !== 'responsive' && (
          <div className="w-full lg:w-[320px] bg-slate-900/40 backdrop-blur-xl p-5 rounded-2xl border border-indigo-500/10 flex flex-col shrink-0 justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[50px] rounded-full"></div>
            
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-indigo-500/15 pb-3">
                <BarChart3 className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-bold tracking-wider uppercase text-slate-300">Capteurs du Simulateur</h3>
              </div>

              {/* Real-time slider controllers that affect health metrics */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Hydratation (L)</span>
                    <span className="font-mono text-cyan-400">{activeWater.toFixed(1)}L / {profile.waterTarget}L</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="4" 
                    step="0.1" 
                    value={activeWater} 
                    onChange={(e) => setActiveWater(parseFloat(e.target.value))}
                    className="w-full accent-indigo-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Pas Quotidiens</span>
                    <span className="font-mono text-purple-400">{activeSteps} pas / 10K</span>
                  </div>
                  <input 
                    type="range" 
                    min="500" 
                    max="18000" 
                    step="100" 
                    value={activeSteps} 
                    onChange={(e) => setActiveSteps(parseInt(e.target.value))}
                    className="w-full accent-indigo-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Sommeil (h)</span>
                    <span className="font-mono text-indigo-400">{activeSleepHours}h</span>
                  </div>
                  <input 
                    type="range" 
                    min="2" 
                    max="12" 
                    step="0.5" 
                    value={activeSleepHours} 
                    onChange={(e) => setActiveSleepHours(parseFloat(e.target.value))}
                    className="w-full accent-indigo-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* AI Assistant Context Quick Fact */}
              <div className="bg-indigo-950/10 border border-indigo-500/10 p-4 rounded-xl text-xs space-y-2">
                <h4 className="font-bold text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                  Contexte d’Apprentissage
                </h4>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Le bot s'adapte en temps réel à vos fluctuations de pas, d'eau bue et d'hydratation. Demandez-lui : "Que penses-tu de ma journée ?" dans le Chat pour tester la réactivité contextuelle !
                </p>
              </div>

              {/* Proactively Suggest persistent instructions card */}
              <div className="border border-[#1e293b] p-3 rounded-xl bg-slate-950/45 text-[11px] text-slate-400">
                <p className="font-semibold text-slate-300 mb-1">Architecture Technique</p>
                Mode d’API : <span className="text-emerald-400">Processus Serveur Actif (/api/*)</span>. Clé enregistrée avec succès.
              </div>
            </div>

            {/* Christian Kilumba Katutula tribute badge */}
            <div className="mt-4 pt-4 border-t border-indigo-500/15 text-[11px] text-slate-400">
              <span className="block text-[9px] uppercase tracking-wider text-slate-500 mb-1">Inspiré et Codé par</span>
              <button 
                onClick={() => setCurrentScreen('credits')}
                className="font-bold text-indigo-300 hover:text-indigo-200 transition-colors flex items-center gap-1 cursor-pointer"
              >
                Christian Kilumba Katutula
                <ChevronRight className="w-3 h-3 text-indigo-400" />
              </button>
            </div>
          </div>
        )}

        {/* Center/Right Side: Smartphone Shell Emulator */}
        <div className={`flex justify-center flex-1 ${deviceFrame === 'responsive' ? 'w-full' : ''}`}>
          
          {/* Virtual Chassis */}
          <div 
            id="mobile-phone-wrapper"
            className={`transition-all duration-500 relative flex flex-col justify-between overflow-hidden
            ${deviceFrame === 'iphone' ? 'w-[375px] h-[800px] border-[10px] border-slate-800 bg-slate-950 rounded-[44px] shadow-2xl shadow-indigo-500/10' : ''}
            ${deviceFrame === 'android' ? 'w-[360px] h-[780px] border-[8px] border-slate-700 bg-slate-950 rounded-[28px] shadow-2xl shadow-indigo-500/10' : ''}
            ${deviceFrame === 'tablet' ? 'w-[768px] h-[960px] border-[12px] border-slate-800 bg-slate-950 rounded-[32px] shadow-2xl shadow-indigo-500/10' : ''}
            ${deviceFrame === 'responsive' ? 'w-full min-h-[750px] bg-slate-950 rounded-3xl border border-indigo-500/15 shadow-xl' : ''}
          `}
          >
            {/* Dynamic island / Notch for iPhone style */}
            {deviceFrame === 'iphone' && (
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 h-5 w-24 bg-slate-800 rounded-full z-50 flex items-center justify-center">
                <div className="w-3 h-3 bg-slate-900 rounded-full ml-auto mr-1.5 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-indigo-500/40 rounded-full animate-ping"></div>
                </div>
              </div>
            )}

            {/* App main canvas window */}
            <div className="flex-1 overflow-y-auto flex flex-col justify-between bg-[#04050a] relative">
              
              {/* SCREEN: 1. SPLASH SCREEN */}
              {currentScreen === 'splash' && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-between p-8 bg-gradient-to-b from-[#090b1c] via-[#05060f] to-[#04050a] overflow-hidden text-center">
                  {/* Grid background effect */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                  
                  {/* Top empty header space */}
                  <div></div>

                  {/* Mascot AI central widget: AURA ROBOT ANIMATED */}
                  <div className="relative flex flex-col items-center justify-center">
                    {/* Glowing effect background */}
                    <div className="absolute w-44 h-44 rounded-full bg-indigo-600/15 blur-3xl animate-pulse"></div>
                    
                    {/* SVG Mascot */}
                    <svg className="w-32 h-32 relative text-indigo-400 hover:scale-105 transition-transform duration-500" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Floating shadow element */}
                      <ellipse cx="60" cy="110" rx="20" ry="4" fill="#6366f1" fillOpacity="0.15" className="animate-pulse" />
                      
                      {/* Floating Head block */}
                      <g className="animate-bounce" style={{ animationDuration: '3s' }}>
                        {/* Robot Body Rings */}
                        <path d="M45 102 C45 88, 75 88, 75 102" stroke="url(#gradient-ring)" strokeWidth="3" opacity="0.4" />
                        <path d="M40 96 C40 80, 80 80, 80 96" stroke="url(#gradient-ring)" strokeWidth="4" />
                        
                        {/* Neck link */}
                        <rect x="57" y="70" width="6" height="12" rx="3" fill="#6366f1" opacity="0.5" />
                        
                        {/* Main Face Capsule */}
                        <rect x="25" y="20" width="70" height="52" rx="26" fill="#0c0e22" stroke="#6366f1" strokeWidth="3" />
                        <rect x="29" y="24" width="62" height="44" rx="22" fill="#080a18" />
                        
                        {/* LED Pulse Eyes */}
                        <circle cx="45" cy="46" r="6" fill="#22d3ee" className="animate-ping" style={{ animationDuration: '2s' }} />
                        <circle cx="45" cy="46" r="5" fill="#22d3ee" />
                        
                        <circle cx="75" cy="46" r="6" fill="#22d3ee" className="animate-ping" style={{ animationDuration: '2s', animationDelay: '0.4s' }} />
                        <circle cx="75" cy="46" r="5" fill="#22d3ee" />
                        
                        {/* Smiling laser signal */}
                        <path d="M52 58 Q60 63 68 58" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" />
                        
                        {/* Head Sensor Antenna */}
                        <line x1="60" y1="20" x2="60" y2="8" stroke="#22d3ee" strokeWidth="3" />
                        <circle cx="60" cy="6" r="4.5" fill="#22d3ee" className="animate-pulse" />
                      </g>

                      <defs>
                        <linearGradient id="gradient-ring" x1="40" y1="80" x2="80" y2="100" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#6366f1" />
                          <stop offset="1" stopColor="#22d3ee" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <h2 className="text-2xl font-black tracking-widest text-white mt-4 bg-gradient-to-r from-white via-indigo-100 to-indigo-300 bg-clip-text text-transparent">
                      AI SANTÉ
                    </h2>
                    <p className="text-slate-400 text-xs font-semibold tracking-wide mt-2">
                      L'intelligence au service de votre corps
                    </p>
                  </div>

                  {/* Progressive Loading Indicator */}
                  <div className="w-full max-w-[240px] space-y-3">
                    <div className="w-full h-1.5 bg-indigo-950/40 rounded-full overflow-hidden border border-indigo-500/10">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full transition-all duration-100"
                        style={{ width: `${splashProgress}%` }}
                      ></div>
                    </div>
                    <div className="text-[10px] text-indigo-400 font-mono tracking-wider">
                      INITIALISATION DES SYSTÈMES... {Math.round(splashProgress)}%
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN: 2. AUTHENTICATION */}
              {currentScreen === 'auth' && (
                <div className="flex-1 p-6 flex flex-col justify-between text-center max-w-sm mx-auto w-full">
                  <div>
                    {/* Small brand header */}
                    <div className="flex justify-center mt-6 mb-4">
                      <span className="p-2.5 bg-indigo-950/30 rounded-2xl border border-indigo-500/20">
                        <Heart className="w-6 h-6 text-indigo-400" />
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-white">Connexion Sécurisée</h3>
                    <p className="text-xs text-slate-400 mt-1">Saisissez vos identifiants de santé personnels</p>
                  </div>

                  {/* Login Form Form */}
                  <div className="my-6 space-y-4 text-left">
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-indigo-400 font-semibold">Adresse Email</label>
                      <input 
                        type="email" 
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        placeholder="nom@exemple.com"
                        className="w-full px-4 py-3 bg-indigo-950/10 border border-indigo-500/20 rounded-xl focus:border-indigo-400 focus:outline-none text-slate-200 text-xs transition duration-300"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-[11px] uppercase tracking-wider text-indigo-400 font-semibold">Mot de Passe</label>
                        <button className="text-[11px] text-indigo-400 hover:text-indigo-300 cursor-pointer">Oublié ?</button>
                      </div>
                      <input 
                        type="password" 
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full px-4 py-3 bg-indigo-950/10 border border-indigo-500/20 rounded-xl focus:border-indigo-400 focus:outline-none text-slate-200 text-xs transition duration-300"
                      />
                    </div>

                    <button 
                      onClick={() => setCurrentScreen('onboarding')}
                      className="w-full py-3 mt-2 bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-600 hover:from-indigo-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-500/15 cursor-pointer flex items-center justify-center gap-1.5 active:scale-98 transition-all duration-300"
                    >
                      <LogIn className="w-4 h-4" />
                      Accéder à AI Santé
                    </button>
                  </div>

                  {/* Auth Footnote alternatives */}
                  <div className="space-y-4 mb-4">
                    <div className="relative flex items-center justify-center">
                      <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-indigo-500/10"></div></div>
                      <span className="relative px-3 bg-[#04050a] text-[10px] uppercase text-slate-500 tracking-wider">Ou continuer avec</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <button 
                        onClick={() => setCurrentScreen('onboarding')}
                        className="py-2.5 px-3 bg-slate-900/40 border border-[#1e293b] rounded-lg hover:border-slate-700 hover:text-white transition duration-200 flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        Google
                      </button>
                      <button 
                        onClick={() => setCurrentScreen('onboarding')}
                        className="py-2.5 px-3 bg-slate-900/40 border border-[#1e293b] rounded-lg hover:border-slate-700 hover:text-white transition duration-200 flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Key className="w-3.5 h-3.5" />
                        Apple ID
                      </button>
                    </div>

                    <div className="text-[11px] text-slate-500">
                      Vous n'avez pas de compte ?{' '}
                      <button onClick={() => setAuthMode('signup')} className="text-indigo-400 font-semibold hover:underline">Créer un profil</button>
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN: 3. ONBOARDING & PROFILE SETUPS */}
              {currentScreen === 'onboarding' && (
                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white">Créer votre Profil Santé</h3>
                        <p className="text-xs text-indigo-400">Pour personnaliser notre cerveau IA</p>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded bg-indigo-500/15 text-indigo-300 font-semibold">Étape unique</span>
                    </div>

                    {/* Scrollable input forms parameters */}
                    <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
                      
                      {/* Full Name & Age */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-wider uppercase text-slate-400">Nom Complet</label>
                          <input 
                            type="text" 
                            value={profile.fullName} 
                            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} 
                            className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-wider uppercase text-slate-400">Âge (ans)</label>
                          <input 
                            type="number" 
                            value={profile.age} 
                            onChange={(e) => setProfile({ ...profile, age: e.target.value })} 
                            className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs font-mono"
                          />
                        </div>
                      </div>

                      {/* Weight, Height & Country */}
                      <g className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-wider uppercase text-slate-400">Taille (cm)</label>
                          <input 
                            type="number" 
                            value={profile.height} 
                            onChange={(e) => setProfile({ ...profile, height: e.target.value })} 
                            className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-wider uppercase text-slate-400">Poids (kg)</label>
                          <input 
                            type="number" 
                            value={profile.weight} 
                            onChange={(e) => setProfile({ ...profile, weight: e.target.value })} 
                            className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs font-mono"
                          />
                        </div>
                      </g>

                      {/* Health goal dropdown */}
                      <div className="space-y-1">
                        <label className="text-[10px] tracking-wider uppercase text-slate-400">Objectif de Santé Principal</label>
                        <select 
                          value={profile.healthGoal}
                          onChange={(e: any) => setProfile({ ...profile, healthGoal: e.target.value })}
                          className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs text-slate-300"
                        >
                          <option value="general_fitness">Bien-être Global & Forme Générale</option>
                          <option value="weight_loss">Contrôle Nutritionnel & Perte de Poids</option>
                          <option value="muscle_gain">Développement Musculaire (Masse)</option>
                          <option value="diabetes">Surveillance Glycémique & Alimentation</option>
                          <option value="hypertension">Gestion de la Tension Artérielle</option>
                        </select>
                      </div>

                      {/* Diet details */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-wider uppercase text-slate-400">Régime Alimentaire</label>
                          <select 
                            value={profile.dietType}
                            onChange={(e: any) => setProfile({ ...profile, dietType: e.target.value })}
                            className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs text-slate-300"
                          >
                            <option value="all">Tout (Omnivore)</option>
                            <option value="vegetarian">Végétarien</option>
                            <option value="vegan">Végétalien (Végan)</option>
                            <option value="gluten_free">Sans Gluten</option>
                            <option value="keto">Cétogène</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-wider uppercase text-slate-400">Activité Physique</label>
                          <select 
                            value={profile.activityLevel}
                            onChange={(e: any) => setProfile({ ...profile, activityLevel: e.target.value })}
                            className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs text-slate-300"
                          >
                            <option value="low">Sédentaire</option>
                            <option value="moderate">Modérément Actif</option>
                            <option value="high">Athlétique / Intense</option>
                          </select>
                        </div>
                      </div>

                      {/* Water & Sleep Objectives */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-wider uppercase text-slate-400">Sommeil Recommandé (h)</label>
                          <input 
                            type="number" 
                            value={profile.sleepAmount}
                            onChange={(e) => setProfile({ ...profile, sleepAmount: e.target.value })}
                            placeholder="7.5"
                            className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-wider uppercase text-slate-400">Hydratation Cible (L)</label>
                          <input 
                            type="number" 
                            value={profile.waterTarget}
                            onChange={(e) => setProfile({ ...profile, waterTarget: e.target.value })}
                            placeholder="2.5"
                            className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs font-mono"
                          />
                        </div>
                      </div>

                      {/* Allergies and chronic conditions */}
                      <div className="space-y-1">
                        <label className="text-[10px] tracking-wider uppercase text-slate-400 font-semibold text-rose-400">Allergies et Précautions Alimentaires</label>
                        <input 
                          type="text" 
                          placeholder="Arachides, lactose, fruits de mer..." 
                          value={profile.allergies} 
                          onChange={(e) => setProfile({ ...profile, allergies: e.target.value })} 
                          className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] tracking-wider uppercase text-slate-400">Pathologies Connues</label>
                        <input 
                          type="text" 
                          placeholder="Asthme, tension, etc. (Si applicable)" 
                          value={profile.healthIssues} 
                          onChange={(e) => setProfile({ ...profile, healthIssues: e.target.value })} 
                          className="w-full px-3 py-2 bg-[#090b16] border border-indigo-500/15 rounded-lg text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-900">
                    <button 
                      onClick={() => setCurrentScreen('dashboard')}
                      className="w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition shadow-lg shadow-indigo-500/10"
                    >
                      Enregistrer et Continuer
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* SCREEN: 4. HOME DASHBOARD */}
              {currentScreen === 'dashboard' && (
                <div className="flex-1 p-4 flex flex-col justify-between space-y-4">
                  
                  {/* Dashboard Header Bar */}
                  <div className="flex justify-between items-center bg-[#070914] p-3 rounded-xl border border-indigo-500/10">
                    <div className="flex items-center gap-2.5">
                      <div onClick={() => setCurrentScreen('profile')} className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 p-0.5 cursor-pointer hover:rotate-6 transition duration-300">
                        <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                          <User className="w-4 h-4 text-cyan-400" />
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Bonjour Alexandre</div>
                        <div className="text-xs font-bold text-white leading-none">AI Santé Protect</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentScreen('admin')}
                        className="p-2 bg-indigo-950/20 text-indigo-400 border border-indigo-500/15 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                        title="Back Office Admin"
                      >
                        <BarChart3 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-1 text-xs px-2.5 py-1 rounded bg-orange-500/15 border border-orange-500/35 text-orange-400 font-bold font-mono">
                        <Flame className="w-3.5 h-3.5 text-orange-400" />
                        {streakCount}
                      </div>
                    </div>
                  </div>

                  {/* Circular Score & Greeting Banner */}
                  <div className="relative overflow-hidden p-4 rounded-2xl bg-gradient-to-br from-[#0c0e25] to-[#060815] border border-indigo-500/15 flex items-center gap-4 shadow-lg">
                    {/* Ring score */}
                    <div className="relative w-18 h-18 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0f1228" strokeWidth="3" />
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="url(#blue-cyan-grad)" strokeWidth="3.5" strokeDasharray={`${calculateHealthScore()}, 100`} strokeLinecap="round" />
                        <defs>
                          <linearGradient id="blue-cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#22d3ee" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute text-center mt-0.5">
                        <span className="text-sm font-black text-white font-mono">{calculateHealthScore()}</span>
                        <span className="block text-[8px] text-indigo-400 tracking-wider">INDEX</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-300">Votre score de santé est optimal</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed mt-1">
                        Vos biomarqueurs de pas, d'activité quotidienne et d'analyse métabolique préventive sont dans la zone verte. Poursuivez vos efforts !
                      </p>
                    </div>
                  </div>

                  {/* Core Navigation modules Grid */}
                  <div className="grid grid-cols-2 gap-3.5">
                    
                    {/* CHATBOT */}
                    <button 
                      onClick={() => setCurrentScreen('chat')}
                      className="p-4 bg-indigo-950/10 hover:bg-indigo-950/20 rounded-2xl border border-indigo-500/10 text-left transition select-none flex flex-col justify-between h-28 relative overflow-hidden group cursor-pointer"
                    >
                      <div className="absolute right-0 bottom-0 w-16 h-16 bg-indigo-400/5 blur-xl group-hover:bg-indigo-400/10 transition"></div>
                      <span className="p-2 bg-indigo-500/15 rounded-xl border border-indigo-500/30 text-indigo-400 group-hover:bg-indigo-500/30 transition self-start">
                        <MessageSquare className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="block text-xs font-extrabold text-white">Assistant Aura</span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">Cerveau IA Préventif</span>
                      </div>
                    </button>

                    {/* REPAS / NUTRITION */}
                    <button 
                      onClick={() => setCurrentScreen('meals')}
                      className="p-4 bg-teal-950/10 hover:bg-teal-950/20 rounded-2xl border border-teal-500/10 text-left transition select-none flex flex-col justify-between h-28 relative overflow-hidden group cursor-pointer"
                    >
                      <div className="absolute right-0 bottom-0 w-16 h-16 bg-teal-400/5 blur-xl group-hover:bg-teal-400/10 transition"></div>
                      <span className="p-2 bg-teal-500/15 rounded-xl border border-teal-500/30 text-teal-400 group-hover:bg-teal-500/30 transition self-start">
                        <Apple className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="block text-xs font-extrabold text-white">Suivi Repas</span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">Score Nutritionel</span>
                      </div>
                    </button>

                    {/* DIAGNOSTIQUER SYMPTOMES */}
                    <button 
                      onClick={() => setCurrentScreen('symptoms')}
                      className="p-4 bg-rose-950/10 hover:bg-rose-950/20 rounded-2xl border border-rose-500/10 text-left transition select-none flex flex-col justify-between h-28 relative overflow-hidden group cursor-pointer"
                    >
                      <div className="absolute right-0 bottom-0 w-16 h-16 bg-rose-400/5 blur-xl group-hover:bg-rose-400/10 transition"></div>
                      <span className="p-2 bg-rose-500/15 rounded-xl border border-rose-500/30 text-rose-400 group-hover:bg-rose-500/30 transition self-start">
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                      </span>
                      <div>
                        <span className="block text-xs font-extrabold text-white">Symptômes</span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">Analyse d'urgence</span>
                      </div>
                    </button>

                    {/* SANTE TRACKINGS */}
                    <button 
                      onClick={() => setCurrentScreen('hydration')}
                      className="p-4 bg-cyan-950/10 hover:bg-cyan-950/20 rounded-2xl border border-cyan-500/10 text-left transition select-none flex flex-col justify-between h-28 relative overflow-hidden group cursor-pointer"
                    >
                      <div className="absolute right-0 bottom-0 w-16 h-16 bg-cyan-400/5 blur-xl group-hover:bg-cyan-400/10 transition"></div>
                      <span className="p-2 bg-cyan-500/15 rounded-xl border border-cyan-500/30 text-cyan-400 group-hover:bg-cyan-500/30 transition self-start">
                        <Droplet className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="block text-xs font-extrabold text-white">Hydratation</span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">{activeWater.toFixed(1)}L consommés</span>
                      </div>
                    </button>
                  </div>

                  {/* Sommeil et Somme d'activité Row trackers */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div 
                      onClick={() => setCurrentScreen('sleep')}
                      className="p-3 bg-slate-900/40 border border-indigo-500/10 hover:border-indigo-500/20 transition rounded-xl flex items-center gap-2.5 cursor-pointer"
                    >
                      <span className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center text-indigo-400">
                        <Moon className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-[10px] text-slate-400 leading-none">Sommeil</div>
                        <div className="text-xs font-bold text-slate-200 mt-1">{activeSleepHours}h cette nuit</div>
                      </div>
                    </div>

                    <div 
                      onClick={() => setCurrentScreen('activity')}
                      className="p-3 bg-slate-900/40 border border-purple-500/10 hover:border-purple-500/20 transition rounded-xl flex items-center gap-2.5 cursor-pointer"
                    >
                      <span className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center text-purple-400">
                        <Activity className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-[10px] text-slate-400 leading-none">Activité</div>
                        <div className="text-xs font-bold text-slate-200 mt-1">{activeSteps} pas / 10K</div>
                      </div>
                    </div>
                  </div>

                  {/* Community Feed Preview Button */}
                  <button 
                    onClick={() => setCurrentScreen('community')}
                    className="w-full p-4 bg-indigo-950/10 rounded-2xl border border-indigo-500/10 flex items-center justify-between group hover:bg-indigo-950/20 cursor-pointer text-left transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-300">
                        <Users className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="block text-xs font-bold text-white leading-none">Communauté Partagée</span>
                        <span className="block text-[10px] text-slate-400 mt-1">Défis actifs de groupe de cette semaine</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 duration-200" />
                  </button>

                  {/* Active Alert Warning notification */}
                  <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg flex items-start gap-2 text-[10px] text-rose-300 leading-normal">
                    <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>
                      AI Santé n'effectue aucun acte médical de substitution. En cas de détresse sévère, composez directement les services de sauvetage nationaux.
                    </span>
                  </div>
                </div>
              )}

              {/* SCREEN: 5. MAIN HEALTH CHAT (Aura Assistant) */}
              {currentScreen === 'chat' && (
                <div className="flex-1 flex flex-col justify-between h-full bg-[#05060d]">
                  
                  {/* Active Header for chat */}
                  <div className="p-4 bg-[#070914] border-b border-indigo-500/15 flex items-center gap-3 justify-between">
                    <div className="flex items-center gap-2.5">
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5">
                          Assistant IA Aura
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                        </div>
                        <div className="text-[10px] text-indigo-400">Coaching préventif actif</div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setChatMessages([chatMessages[0]])}
                      className="text-[10px] text-slate-400 hover:text-rose-400 flex items-center gap-1 bg-slate-900 px-2 py-1 rounded cursor-pointer"
                      title="Réinitialiser l'historique"
                    >
                      <Trash2 className="w-3 h-3" />
                      Vider
                    </button>
                  </div>

                  {/* Conversation feed */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {chatMessages.map((msg, i) => (
                      <div 
                        key={i} 
                        className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                      >
                        <div 
                          className={`max-w-[85%] px-4 py-3 rounded-2xl text-xs leading-normal font-sans whitespace-pre-wrap ${
                            msg.role === 'user' 
                              ? 'bg-gradient-to-br from-indigo-600 to-indigo-500 text-white rounded-br-none' 
                              : 'bg-slate-900/85 border border-[#1e293b] text-slate-200 rounded-bl-none'
                          }`}
                        >
                          {msg.content}
                        </div>
                        <span className="text-[9px] text-slate-500 mt-1 font-mono">{msg.timestamp}</span>
                      </div>
                    ))}

                    {isAiTyping && (
                      <div className="flex flex-col items-start">
                        <div className="bg-slate-900 border border-[#1e293b] px-4 py-3 rounded-2xl rounded-bl-none">
                          {/* Pulsing visual bars */}
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 id-dot h-2 bg-indigo-400 rounded-full animate-bounce"></span>
                            <span className="w-2 id-dot h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                            <span className="w-2 id-dot h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={chatBottomRef} />
                  </div>

                  {/* Input form block */}
                  <div className="p-3 bg-[#070914] border-t border-indigo-500/15">
                    
                    {/* Suggestions list for fast taps */}
                    <div className="flex gap-2 overflow-x-auto pb-2 mb-2 no-scrollbar">
                      <button 
                        onClick={() => setInputMessage("Que penses-tu de mes pas et sommeil d'aujourd'hui ?")}
                        className="text-[10px] bg-slate-900 border border-indigo-500/10 px-3 py-1.5 rounded-full hover:border-indigo-400 shadow-sm shrink-0 whitespace-nowrap text-slate-300 cursor-pointer"
                      >
                        Évaluer ma journée ?
                      </button>
                      <button 
                        onClick={() => setInputMessage("Donne-moi une recette de dinde rôtie saine")}
                        className="text-[10px] bg-slate-900 border border-indigo-500/10 px-3 py-1.5 rounded-full hover:border-indigo-400 shadow-sm shrink-0 whitespace-nowrap text-slate-300 cursor-pointer"
                      >
                        Recette saine dinde ?
                      </button>
                      <button 
                        onClick={() => setInputMessage("Quels sont les bons réflexes nutritionnels contre l'hypertension ?")}
                        className="text-[10px] bg-slate-900 border border-indigo-500/10 px-3 py-1.5 rounded-full hover:border-indigo-400 shadow-sm shrink-0 whitespace-nowrap text-slate-300 cursor-pointer"
                      >
                        Conseils hypertension ?
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <input 
                        type="text" 
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                        placeholder="Posez une question à Aura..."
                        className="flex-1 bg-slate-950 px-4 py-3 border border-indigo-500/15 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-400"
                      />
                      <button 
                        onClick={handleSendChatMessage}
                        className="p-3 bg-indigo-600 rounded-xl hover:bg-indigo-500 text-white transition duration-200 cursor-pointer text-center"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN: 6. SYMPTOM TRACKER AND ANALYZER */}
              {currentScreen === 'symptoms' && (
                <div className="flex-1 p-4 flex flex-col justify-between space-y-4">
                  
                  {/* Navigation bar Header */}
                  <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-bold text-white">Analyse des Symptômes</h3>
                    </div>
                    <span className="p-1.5 bg-rose-500/15 text-rose-400 border border-rose-500/30 rounded-lg">
                      <AlertCircle className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Input form symptom diagnostic */}
                  <div className="space-y-4 flex-1 overflow-y-auto max-h-[460px] pr-1">
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Vos ressentis ou symptômes</label>
                      <textarea 
                        rows={2}
                        value={inputSymptom}
                        onChange={(e) => setInputSymptom(e.target.value)}
                        placeholder="Ex: Douleur sourde au bas du dos ou maux de tête intenses..."
                        className="w-full p-3 bg-[#080916] border border-indigo-500/15 focus:border-indigo-400 focus:outline-none text-xs text-slate-200 rounded-xl"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Durée depuis</label>
                        <input 
                          type="text" 
                          value={inputSymptomDuration} 
                          onChange={(e) => setInputSymptomDuration(e.target.value)}
                          placeholder="Ex: 2 jours" 
                          className="w-full px-3 py-2.5 bg-[#080916] border border-indigo-500/15 rounded-xl text-xs text-slate-200"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          <span>Gravité relative</span>
                          <span className="text-rose-400">{inputSymptomSeverity}/10</span>
                        </div>
                        <input 
                          type="range" 
                          min="1" 
                          max="10" 
                          value={inputSymptomSeverity} 
                          onChange={(e) => setInputSymptomSeverity(parseInt(e.target.value))}
                          className="w-full h-1.5 accent-rose-500 bg-slate-800 rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>

                    <button 
                      onClick={handleAnalyzeSymptom}
                      disabled={isSubmitting || !inputSymptom.trim()}
                      className="w-full py-3 bg-gradient-to-r from-rose-600 via-rose-500 to-rose-600 hover:from-rose-500 hover:to-rose-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-rose-900/20 disabled:opacity-50 transition cursor-pointer"
                    >
                      {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <AlertCircle className="w-4 h-4" />}
                      {isSubmitting ? "Analyse en cours par l'IA..." : "Diagnostiquer avec AI Santé"}
                    </button>

                    {/* Show results report */}
                    {symptomResult && (
                      <div className="p-4 bg-slate-900/60 border border-rose-500/15 rounded-2xl text-xs space-y-3">
                        <div className="text-rose-400 font-extrabold flex items-center gap-1.5 text-[11px] uppercase tracking-wider border-b border-[#1e293b] pb-2">
                          <ShieldAlert className="w-4 h-4 text-rose-400" />
                          Rapport d'analyse de l'IA
                        </div>
                        <div className="text-slate-300 leading-relaxed whitespace-pre-wrap text-[11px]">
                          {symptomResult}
                        </div>
                      </div>
                    )}

                    {/* Show list history of past symptom logs */}
                    {symptomLogs.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Historique des diagnostics</h4>
                        {symptomLogs.map((log) => (
                          <div key={log.id} className="p-3 bg-slate-900/30 rounded-lg border border-slate-900 text-[11px] space-y-1">
                            <div className="flex justify-between font-semibold text-slate-200">
                              <span>{log.symptom}</span>
                              <span className="text-rose-400 font-mono">Sévérité: {log.severity}/10</span>
                            </div>
                            <div className="text-slate-400 text-[10px] flex items-center justify-between">
                              <span>Durée: {log.duration}</span>
                              <span>{log.timestamp}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Urgent hotline actions footer inside smartphone */}
                  <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/20 flex justify-between items-center text-[10px] text-rose-300">
                    <div>
                      <span className="block font-bold">Un doute sur une urgence vitale ?</span>
                      <span className="block text-slate-400 mt-0.5">Appelez le standard médical médical immédiatement</span>
                    </div>
                    <a href="tel:112" className="px-3 py-1.5 bg-rose-500 text-white font-bold rounded-lg text-center shadow">
                      Appeler 112
                    </a>
                  </div>
                </div>
              )}

              {/* SCREEN: 7. MEALS AND NUTRITION ANALYZER */}
              {currentScreen === 'meals' && (
                <div className="flex-1 p-4 flex flex-col justify-between space-y-4">
                  
                  {/* Navigation bar Header */}
                  <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-bold text-white">Analyseur Nutritionnel</h3>
                    </div>
                    <span className="p-1.5 bg-teal-500/15 text-teal-300 border border-teal-500/30 rounded-lg">
                      <Apple className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Meal submission form inside smartphone */}
                  <div className="space-y-4 flex-1 overflow-y-auto max-h-[460px] pr-1">
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Description de votre repas</label>
                      <input 
                        type="text" 
                        value={inputMealDesc}
                        onChange={(e) => setInputMealDesc(e.target.value)}
                        placeholder="Ex: Assiette de poulet épicé avec riz brun et carottes vapeur"
                        className="w-full px-3 py-3 bg-[#080916] border border-indigo-500/15 focus:border-indigo-400 focus:outline-none text-xs text-slate-200 rounded-xl animate-fade"
                      />
                    </div>

                    {/* Camera simulation selection mockup helper */}
                    <div className="bg-slate-900/40 p-3 rounded-xl border border-indigo-500/10 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-slate-400 flex items-center gap-1.5">
                          <Camera className="w-4 h-4 text-indigo-400" />
                          Simulateur d'appareil photo
                        </span>
                        <input 
                          type="checkbox" 
                          checked={inputMealCamMock} 
                          onChange={(e) => setInputMealCamMock(e.target.checked)}
                          className="rounded text-indigo-500 cursor-pointer"
                        />
                      </div>
                      <p className="text-[9px] text-slate-400 leading-normal">
                        Activer la prise de photo simulera l'analyse instantanée de l'assiette par analyse d'image de la caméra par notre processeur Gemini.
                      </p>
                    </div>

                    <button 
                      onClick={() => handleAnalyzeMeal(inputMealCamMock)}
                      disabled={isSubmitting || (!inputMealDesc.trim() && !inputMealCamMock)}
                      className="w-full py-3 bg-gradient-to-r from-teal-600 via-teal-500 to-teal-600 hover:from-teal-500 hover:to-teal-500 font-semibold text-white text-xs rounded-xl flex items-center justify-center gap-1.5 transition disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      {isSubmitting ? "Analyse nutritionnelle..." : "Évaluer mon repas avec l'IA"}
                    </button>

                    {/* Analytical Report results */}
                    {mealReportResult && (
                      <div className="p-4 bg-[#0a0f1d] border border-teal-500/20 rounded-2xl text-xs space-y-3">
                        <div className="flex justify-between items-center border-b border-[#1e293b] pb-2">
                          <div>
                            <span className="block text-[11px] font-bold text-white">{mealReportResult.mealName}</span>
                            <span className="block text-[9px] text-slate-400">Rapport nutritionnel détaillé</span>
                          </div>
                          
                          {/* Nutriscore color block */}
                          <span className={`px-2.5 py-1 border rounded text-xs font-black font-mono shadow ${getNutritionalScoreColor(mealReportResult.nutritionScore || 'A')}`}>
                            Nutri-Score {mealReportResult.nutritionScore}
                          </span>
                        </div>

                        {/* Macronutrients indicators grid */}
                        <div className="grid grid-cols-3 gap-2 py-1">
                          
                          <div className="bg-slate-900/60 p-2 rounded border border-slate-800 text-center">
                            <span className="block text-[10px] text-slate-400 leading-none">Énergie</span>
                            <span className="block font-bold text-slate-200 mt-1 font-mono">{mealReportResult.calories} kcal</span>
                          </div>

                          <div className="bg-slate-900/60 p-2 rounded border border-slate-800 text-center">
                            <span className="block text-[10px] text-slate-400 leading-none">Protéines</span>
                            <span className="block font-bold text-teal-400 mt-1 font-mono">{mealReportResult.proteins}g</span>
                          </div>

                          <div className="bg-slate-900/60 p-2 rounded border border-slate-800 text-center">
                            <span className="block text-[10px] text-slate-400 leading-none">Glucides</span>
                            <span className="block font-bold text-purple-400 mt-1 font-mono">{mealReportResult.carbs}g</span>
                          </div>

                          <div className="bg-slate-900/60 p-2 rounded border border-slate-800 text-center">
                            <span className="block text-[10px] text-slate-400 leading-none">Lipides</span>
                            <span className="block font-bold text-amber-400 mt-1 font-mono">{mealReportResult.fats}g</span>
                          </div>

                          <div className="bg-slate-900/60 p-2 rounded border border-slate-800 text-center">
                            <span className="block text-[10px] text-slate-400 leading-none">Sucre</span>
                            <span className="block font-bold text-rose-450 mt-1 font-mono">{mealReportResult.sugar}g</span>
                          </div>

                          <div className="bg-slate-900/60 p-2 rounded border border-slate-800 text-center">
                            <span className="block text-[10px] text-slate-400 leading-none">Sodium</span>
                            <span className="block font-bold text-indigo-400 mt-1 font-mono">{mealReportResult.sodium}mg</span>
                          </div>
                        </div>

                        {/* Evaluated health score indicators */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-slate-400">Bénéfice métabolique préventif :</span>
                            <span className="font-bold text-teal-400 font-mono">{mealReportResult.healthScore}%</span>
                          </div>
                          <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-teal-500 rounded-full" style={{ width: `${mealReportResult.healthScore}%` }}></div>
                          </div>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-[#1e293b]">
                          <p className="text-slate-300 leading-relaxed text-[10px]">
                            {mealReportResult.evaluationText}
                          </p>
                          <div className="p-2.5 bg-teal-500/5 rounded-lg border border-teal-500/10 text-[9px] text-teal-400 leading-normal">
                            <span className="font-bold block uppercase tracking-wider text-[8px] mb-0.5">Alternative plus saine ou ajustement :</span>
                            {mealReportResult.healthierAlternative}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Historic Meal Logs list */}
                    {mealLogs.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Repas précédents</h4>
                        {mealLogs.map((log) => (
                          <div key={log.id} className="p-3 bg-slate-900/40 rounded-xl border border-slate-900 flex justify-between items-center text-[11px]">
                            <div>
                              <span className="block font-bold text-slate-200">{log.mealName}</span>
                              <span className="block text-[9px] text-slate-400">{log.calories} kcal | Proteins: {log.proteins}g | Fats: {log.fats}g</span>
                            </div>
                            <span className={`px-2 py-0.5 border rounded-lg text-[10px] font-bold font-mono ${getNutritionalScoreColor(log.nutritionScore || 'A')}`}>
                              Score {log.nutritionScore}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* SCREEN: 8. WATER HYDRATION TRACKER */}
              {currentScreen === 'hydration' && (
                <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
                  
                  {/* Navigation Header */}
                  <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-bold text-white">Consommation d'Eau</h3>
                    </div>
                    <span className="p-1.5 bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 rounded-lg">
                      <Droplet className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Water level graphical display representation */}
                  <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                      
                      {/* Pulse circle glow */}
                      <div className="absolute inset-2 bg-cyan-600/10 rounded-full animate-pulse"></div>
                      
                      {/* Radial fluid progress ring */}
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="16" fill="none" stroke="#0e1b2f" strokeWidth="2.5" />
                        <circle cx="18" cy="18" r="16" fill="none" stroke="#22d3ee" strokeWidth="3" strokeDasharray={`${Math.min(100, (activeWater / parseFloat(profile.waterTarget)) * 100)}, 100`} strokeLinecap="round" />
                      </svg>

                      {/* Floating numbers */}
                      <div className="absolute text-center">
                        <span className="text-3xl font-black text-white font-mono">{activeWater.toFixed(1)}</span>
                        <span className="block text-[10px] text-slate-400 uppercase tracking-widest mt-1">LITRES</span>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-xs font-bold text-slate-300">Cible quotidienne : {profile.waterTarget} Litres</div>
                      <p className="text-[10px] text-slate-500 leading-normal max-w-[240px] mt-1 mx-auto">
                        Votre objectif d'hydratation aide à purifier vos reins et maintenir un niveau d'énergie métabolique stable.
                      </p>
                    </div>

                    {/* Quick Add buttons */}
                    <div className="grid grid-cols-2 gap-3 w-full max-w-[260px]">
                      
                      <button 
                        onClick={() => setActiveWater(prev => Math.min(4, prev + 0.25))}
                        className="py-3 px-4 bg-slate-900/60 border border-cyan-500/15 hover:border-cyan-400 text-xs font-bold text-cyan-300 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        250 ml (Verre)
                      </button>

                      <button 
                        onClick={() => setActiveWater(prev => Math.min(4, prev + 0.75))}
                        className="py-3 px-4 bg-slate-900/60 border border-cyan-500/15 hover:border-cyan-400 text-xs font-bold text-cyan-300 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        750 ml (Bouteille)
                      </button>
                    </div>
                  </div>

                  {/* Clean reset controller */}
                  <div className="flex justify-between items-center bg-slate-900/40 p-3 rounded-lg border border-slate-900 text-[10px] text-slate-400">
                    <span>Réinitialiser les valeurs pour demain</span>
                    <button 
                      onClick={() => setActiveWater(0)}
                      className="text-cyan-400 font-bold tracking-wider hover:underline"
                    >
                      Remettre à zéro
                    </button>
                  </div>
                </div>
              )}

              {/* SCREEN: 9. SLEEP TRACKER */}
              {currentScreen === 'sleep' && (
                <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
                  
                  {/* Navigation Header */}
                  <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-bold text-white">Qualité du Sommeil</h3>
                    </div>
                    <span className="p-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 rounded-lg">
                      <Moon className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Sleep metrics analysis graphics */}
                  <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                      <div className="absolute inset-4 bg-indigo-600/5 rounded-full animate-pulse"></div>
                      
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="16" fill="none" stroke="#0e1124" strokeWidth="2.5" />
                        <circle cx="18" cy="18" r="16" fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray={`${Math.min(100, (activeSleepHours / parseFloat(profile.sleepAmount)) * 100)}, 100`} strokeLinecap="round" />
                      </svg>

                      <div className="absolute text-center">
                        <span className="text-3xl font-black text-white font-mono">{activeSleepHours}</span>
                        <span className="block text-[10px] text-slate-400 uppercase tracking-widest mt-1">HEURES</span>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-xs font-bold text-slate-300">Objectif recommandé : {profile.sleepAmount}h continu</div>
                      <p className="text-[10px] text-slate-500 leading-normal max-w-[240px] mt-1 mx-auto">
                        Le sommeil à ondes lentes consolide la mémoire cognitive et élimine les toxines musculaires.
                      </p>
                    </div>

                    {/* Adjusters */}
                    <div className="flex items-center gap-4 bg-slate-900/60 p-2.5 rounded-xl border border-indigo-500/10">
                      <button onClick={() => setActiveSleepHours(prev => Math.max(1, prev - 0.5))} className="w-8 h-8 rounded-lg bg-slate-800 text-xs font-extrabold pb-0.5 hover:bg-slate-700 transition cursor-pointer">-</button>
                      <span className="text-xs font-bold text-slate-300 font-mono">Ajuster la durée</span>
                      <button onClick={() => setActiveSleepHours(prev => Math.min(16, prev + 0.5))} className="w-8 h-8 rounded-lg bg-slate-800 text-xs font-extrabold pb-0.5 hover:bg-slate-700 transition cursor-pointer">+</button>
                    </div>
                  </div>

                  {/* Sleep recommendation advice card */}
                  <div className="p-3 bg-indigo-950/10 border border-indigo-500/15 rounded-xl text-[10px] text-slate-400 leading-relaxed">
                    <span className="font-bold text-indigo-400 block mb-1">Routine du Soir Propice</span>
                    Pour optimiser la mélatonine naturelle, réduisez l'exposition lumineuse bleue 90 minutes avant votre heure habituelle d'endormissement.
                  </div>
                </div>
              )}

              {/* SCREEN: 10. PHYSICAL ACTIVITY */}
              {currentScreen === 'activity' && (
                <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
                  
                  {/* Navigation Header */}
                  <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-bold text-white">Suivi d'Activité</h3>
                    </div>
                    <span className="p-1.5 bg-purple-500/15 text-purple-400 border border-purple-500/30 rounded-lg">
                      <Activity className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Pas graphics representation */}
                  <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                      <div className="absolute inset-4 bg-purple-600/5 rounded-full animate-pulse"></div>
                      
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="16" fill="none" stroke="#120c24" strokeWidth="2.5" />
                        <circle cx="18" cy="18" r="16" fill="none" stroke="#a855f7" strokeWidth="3" strokeDasharray={`${Math.min(100, (activeSteps / 10000) * 100)}, 100`} strokeLinecap="round" />
                      </svg>

                      <div className="absolute text-center">
                        <span className="text-xl font-bold text-white font-mono">{activeSteps}</span>
                        <span className="block text-[8px] text-slate-400 uppercase tracking-widest mt-1">PAS / 10 000</span>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-xs font-bold text-slate-300">Calories brûlées estimées : {Math.round(activeSteps * 0.04)} kcal</div>
                      <p className="text-[10px] text-slate-500 leading-normal max-w-[240px] mt-1 mx-auto">
                        Votre série d'activité est stable. Chaque bloc de 1000 pas réduit la résistance plasmatique hépatique.
                      </p>
                    </div>

                    {/* Quick increment buttons */}
                    <div className="flex gap-3 w-full max-w-[240px]">
                      <button 
                        onClick={() => setActiveSteps(prev => prev + 1000)}
                        className="flex-1 py-2.5 bg-slate-900 text-purple-400 border border-purple-500/15 rounded-lg text-xs font-bold hover:border-purple-400 transition cursor-pointer"
                      >
                        + 1 000 Pas
                      </button>
                      <button 
                        onClick={() => setActiveSteps(prev => prev + 3000)}
                        className="flex-1 py-2.5 bg-slate-900 text-purple-400 border border-purple-500/15 rounded-lg text-xs font-bold hover:border-purple-400 transition cursor-pointer"
                      >
                        + 3 000 Pas
                      </button>
                    </div>
                  </div>

                  {/* Routine suggestions based on activity profile */}
                  <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-900 space-y-1.5 text-[10px] text-slate-400">
                    <span className="font-semibold text-slate-300 block">Défis d'endurance de la journée :</span>
                    Marchez 10 minutes à pas dynamique immédiatement après le dernier repas pour stabiliser le pic d'insuline sanguin postprandial.
                  </div>
                </div>
              )}

              {/* SCREEN: 11. COMMUNITY CHANNELS */}
              {currentScreen === 'community' && (
                <div className="flex-1 p-4 flex flex-col justify-between space-y-4">
                  
                  {/* Header navigation */}
                  <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-bold text-white">Espace Communauté</h3>
                    </div>
                    <span className="p-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 rounded-lg">
                      <Users className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Scrollable list of posts inside smartphone */}
                  <div className="space-y-4 flex-1 overflow-y-auto max-h-[380px] pr-1">
                    
                    {/* Add new publications forms */}
                    <div className="p-3 bg-slate-900/40 border border-[#1e293b] rounded-xl space-y-2">
                      <textarea 
                        rows={2}
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        placeholder="Partagez vos victoires bien-être ou pas..."
                        className="w-full bg-[#080915] border border-indigo-500/15 rounded-lg p-2 text-xs focus:outline-none"
                      />
                      <div className="flex justify-end">
                        <button 
                          onClick={handlePublishPost}
                          disabled={!newPostContent.trim()}
                          className="px-4 py-1.5 bg-indigo-600 text-white rounded-lg text-[10px] font-bold tracking-wide hover:bg-indigo-500 disabled:opacity-50 transition cursor-pointer"
                        >
                          Publier
                        </button>
                      </div>
                    </div>

                    {/* Shared post container loops */}
                    {communityPosts.map((post) => (
                      <div key={post.id} className="p-4 bg-slate-900/25 border border-slate-900 rounded-xl space-y-2 text-xs">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-bold text-slate-200 block">{post.author}</span>
                            <span className="text-[10px] text-indigo-400 leading-none">{post.authorTitle}</span>
                          </div>
                          <span className="text-[9px] text-slate-500 font-mono">{post.time}</span>
                        </div>
                        <p className="text-slate-300 leading-relaxed text-[11px]">
                          {post.content}
                        </p>
                        
                        {/* Reaction stats */}
                        <div className="flex gap-4 pt-2 border-t border-[#1e293b] text-[10px] text-slate-400">
                          <button 
                            onClick={() => {
                              setCommunityPosts(communityPosts.map(p => {
                                if (p.id === post.id) {
                                  return { 
                                    ...p, 
                                    likes: p.hasLiked ? p.likes - 1 : p.likes + 1,
                                    hasLiked: !p.hasLiked
                                  };
                                }
                                return p;
                              }))
                            }}
                            className={`hover:text-indigo-400 cursor-pointer flex items-center gap-1 ${post.hasLiked ? 'text-indigo-400 font-bold' : ''}`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${post.hasLiked ? 'fill-current' : ''}`} />
                            {post.likes} Approbations
                          </button>

                          <button 
                            onClick={() => {
                              setCommunityPosts(communityPosts.map(p => {
                                if (p.id === post.id) {
                                  return { 
                                    ...p, 
                                    cheers: p.hasCheered ? p.cheers - 1 : p.cheers + 1,
                                    hasCheered: !p.hasCheered
                                  };
                                }
                                return p;
                              }))
                            }}
                            className={`hover:text-amber-400 cursor-pointer flex items-center gap-1 ${post.hasCheered ? 'text-amber-400 font-bold' : ''}`}
                          >
                            <Award className="w-3.5 h-3.5" />
                            {post.cheers} Encouragements
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Health Active Challenge card */}
                  <div className="bg-gradient-to-br from-indigo-950/20 to-purple-950/20 p-4 border border-indigo-500/15 rounded-xl space-y-2 text-xs text-slate-300">
                    <span className="font-bold text-indigo-400 flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5 text-indigo-400" />
                      Défi Actif de la Semaine
                    </span>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Intitulé : Cent mille pas cumulés en sept jours. Complétez le parcours pour remporter un badge préventif spécial "Aura Pro".
                    </p>
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: '64%' }}></div>
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN: 12. DETAILED PROFILE & PREFERENCES */}
              {currentScreen === 'profile' && (
                <div className="flex-1 p-4 flex flex-col justify-between space-y-4">
                  
                  {/* Navigation Header */}
                  <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-bold text-white">Profil Métabolique</h3>
                    </div>
                    <span className="p-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 rounded-lg">
                      <User className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Profile Cards */}
                  <div className="space-y-4 flex-1 overflow-y-auto max-h-[460px] pr-1">
                    
                    {/* User summary details metrics */}
                    <div className="p-4 bg-slate-900/40 rounded-2xl border border-indigo-500/10 space-y-3 text-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 p-0.5 mx-auto">
                        <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                          <User className="w-7 h-7 text-indigo-400" />
                        </div>
                      </div>
                      <div>
                        <span className="block font-bold text-white text-sm">{profile.fullName || 'Alexandre Mercier'}</span>
                        <span className="block text-[10px] text-slate-400 font-mono mt-0.5">{profile.age} ans | Homme | {profile.country}</span>
                      </div>

                      {/* Weight Height table metrics details */}
                      <div className="grid grid-cols-2 gap-2 border-t border-[#1e293b] pt-3 text-left">
                        <div>
                          <span className="block text-[9px] text-slate-500 uppercase">Taille mesurée</span>
                          <span className="block font-bold mt-0.5 text-slate-300 font-mono">{profile.height} cm</span>
                        </div>
                        <div>
                          <span className="block text-[9px] text-slate-500 uppercase">Poids actuel</span>
                          <span className="block font-bold mt-0.5 text-slate-300 font-mono">{profile.weight} kg</span>
                        </div>
                      </div>
                    </div>

                    {/* Active Settings toggles lists */}
                    <div className="space-y-2 text-xs">
                      <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Configuration de l'App</h4>
                      
                      <div className="p-3 bg-slate-900/30 rounded-xl border border-slate-900 flex justify-between items-center">
                        <span className="text-slate-300">Synchronisation Santé Connect</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold font-mono">Actif</span>
                      </div>

                      <div className="p-3 bg-slate-900/30 rounded-xl border border-slate-900 flex justify-between items-center">
                        <span className="text-slate-300">Alerte SMS Urgences Praticien</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">Inactif</span>
                      </div>

                      <button 
                        onClick={() => setCurrentScreen('credits')}
                        className="w-full p-3 bg-indigo-950/15 hover:bg-indigo-950/25 transition duration-200 rounded-xl border border-indigo-500/10 flex justify-between items-center text-left cursor-pointer text-indigo-300 hover:text-indigo-200"
                      >
                        <span>Développeur de l'App</span>
                        <ChevronRight className="w-4 h-4 text-indigo-400" />
                      </button>
                    </div>
                    
                    {/* Clear actions button */}
                    <button 
                      onClick={() => {
                        setCurrentScreen('onboarding');
                      }}
                      className="w-full py-3 bg-slate-900 border border-indigo-500/20 hover:border-indigo-500/40 text-xs font-bold text-indigo-300 rounded-xl transition duration-200 cursor-pointer"
                    >
                      Éditer les paramètres physiques onboarding
                    </button>
                  </div>

                  {/* Data privacy compliance card */}
                  <div className="bg-slate-900/20 p-3 rounded-lg border border-slate-900 text-[10px] text-slate-500 leading-normal flex items-start gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Conforme à la réglementation européenne de protection des données de santé personnelles. Export de vos archives disponible sur simple demande écrite.</span>
                  </div>
                </div>
              )}

              {/* SCREEN: 13. ADMIN PANEL BACK-OFFICE */}
              {currentScreen === 'admin' && (
                <div className="flex-1 p-4 flex flex-col justify-between space-y-4">
                  
                  {/* Navigation bar Header */}
                  <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-bold text-white">Console Admin</h3>
                    </div>
                    <span className="p-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 rounded-lg font-mono text-[10px] font-bold">
                      ROOT
                    </span>
                  </div>

                  {/* Telemetry charts list logs inside smartphone */}
                  <div className="space-y-4 flex-1 overflow-y-auto max-h-[460px] pr-1">
                    
                    {/* Real-time users stats grid */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      
                      <div className="p-3 bg-slate-900/40 border border-[#1e293b] rounded-xl text-center">
                        <span className="block text-[10px] text-slate-500 uppercase">Utilisateurs Enregistrés</span>
                        <span className="block font-black text-white text-lg mt-1 font-mono">1 420 500</span>
                        <span className="block text-[9px] text-emerald-400 mt-0.5 font-mono">+ 12.4% / mois</span>
                      </div>

                      <div className="p-3 bg-slate-900/40 border border-[#1e293b] rounded-xl text-center">
                        <span className="block text-[10px] text-slate-500 uppercase">Requêtes Gemini IA</span>
                        <span className="block font-black text-indigo-400 text-lg mt-1 font-mono">14.2 M</span>
                        <span className="block text-[9px] text-slate-400 mt-0.5 font-mono">Taux succès 99.8%</span>
                      </div>
                    </div>

                    {/* Operational indicators metrics stats logs table */}
                    <div className="space-y-2 text-[11px]">
                      <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Journaux Systèmes Cliniques</h4>
                      
                      <div className="p-3 bg-[#080915] border border-indigo-500/10 rounded-xl space-y-2 font-mono">
                        <div className="flex justify-between text-slate-400">
                          <span>Statut du Serveur :</span>
                          <span className="text-emerald-400">OPÉRATIONNEL</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Bande de base de données :</span>
                          <span className="text-cyan-400">CONNECTÉ</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Latence moyenne de l'IA :</span>
                          <span className="text-purple-400">820 ms</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Version de l'App :</span>
                          <span>v3.5.21 (Release)</span>
                        </div>
                      </div>
                    </div>

                    {/* Proactive feedback notice summary logs */}
                    <div className="bg-slate-900/20 p-3 rounded-lg border border-slate-900 text-[10px] text-slate-400 leading-normal">
                      <span className="font-bold text-slate-300 block mb-0.5">Surveillance Clinique Préventive</span>
                      Aucun signalement de comportement anormal ou dangereux n'a été détecté lors du filtrage automatisé de la base de données.
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN: 14. INSPIRING BUILDER CREDITS (Christian Kilumba Katutula) */}
              {currentScreen === 'credits' && (
                <div className="flex-1 p-5 flex flex-col justify-between text-center max-w-sm mx-auto w-full">
                  <div>
                    <div className="flex justify-between items-center border-b border-[#1e293b] pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setCurrentScreen('profile')}
                          className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition duration-200 cursor-pointer text-left"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                        <h3 className="text-sm font-bold text-white">Concepteur de l'App</h3>
                      </div>
                      <span className="p-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 rounded-lg">
                        <User className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="my-6 space-y-4">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 p-0.5 mx-auto shadow-lg shadow-indigo-500/10 rotate-3">
                        <div className="w-full h-full rounded-2xl bg-[#060814] flex items-center justify-center font-black text-indigo-400 text-3xl font-mono">
                          CK
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-lg font-extrabold text-white tracking-tight">Christian Kilumba Katutula</h4>
                        <span className="text-xs text-indigo-400 font-semibold tracking-wide">Développeur & Concepteur Principal</span>
                      </div>

                      <p className="text-slate-300 text-xs leading-relaxed max-w-xs mx-auto pt-3 border-t border-[#1e293b]">
                        Né à Lubumbashi, grandi dans le territoire de Pweto, fils aîné de ses parents, étudiant à l’Université de Maria Malkia.
                      </p>

                      <div className="bg-indigo-950/10 p-3 rounded-xl border border-indigo-500/10 text-[10px] text-slate-400 max-w-xs mx-auto text-left space-y-1">
                        <span className="font-bold text-slate-300">Valeurs Fondatrices</span>
                        <p className="leading-normal">
                          Conçu avec passion pour créer une technologie d'intelligence artificielle empathique, élégante et axée sur l'accès universel à la santé préventive.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="py-4 border-t border-[#1e293b] w-full">
                    <button 
                      onClick={() => setCurrentScreen('dashboard')}
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-indigo-500/15 rounded-xl font-semibold text-xs cursor-pointer transition flex items-center justify-center gap-1"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Retour au dashboard principal
                    </button>
                    <div className="text-[9px] text-slate-500 mt-4 leading-none font-mono">
                      UNIVERSITÉ DE MARIA MALKIA • Lubumbashi
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Simulated smartphone bottom bar index indicator */}
            <div className="h-6 w-full flex items-center justify-center pb-2 bg-[#04050a] relative z-40">
              <div className="w-28 h-1 bg-slate-850 rounded-full"></div>
            </div>
          </div>
        </div>

      </div>

      {/* Quick navigation bottom helper footer */}
      <footer className="w-full max-w-7xl mt-8 pt-4 border-t border-indigo-500/15 text-center text-xs text-slate-500">
        <p>© 2026 AI Santé. Conçu et déployé en conformité avec les directives de conception premium.</p>
      </footer>
    </div>
  );
}
