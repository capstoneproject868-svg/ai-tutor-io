import React, { useState, useRef, useEffect } from "react";

// Pointing strictly to your live Render Backend Web Service API endpoint
const BACKEND_URL = "https://ai-tutor-app-pk9l.onrender.com";

const EXAMPLES = {
  "10th": [
    "Explain gravity with a real life example", 
    "Prove why root 2 is irrational step-by-step", 
    "What is refraction of light?"
  ],
  "12th": [
    "Explain macroeconomics inflation balance", 
    "What is the difference between DNA and RNA?", 
    "Explain matrices and determinants simply"
  ],
  "CA Foundation": [
    "Explain the Double Entry System rule", 
    "What is the Indian Contract Act 1872?", 
    "Explain Law of Demand exceptions"
  ]
};

const MENTORS = {
  "10th": [
    { name: "Kristin Watson", topic: "Refraction & Lenses", time: "10.30-12.00" },
    { name: "Cody Fisher", topic: "Quadratic Equations", time: "13.00-14.00" },
    { name: "Jacob Jones", topic: "Chemical Reactions", time: "16.00-17.00" }
  ],
  "12th": [
    { name: "Kristin Watson", topic: "Matrices & Calculus", time: "10.30-12.00" },
    { name: "Cody Fisher", topic: "Partnership Accounts", time: "13.00-14.00" },
    { name: "Jacob Jones", topic: "Macro Economics", time: "16.00-17.00" }
  ],
  "CA Foundation": [
    { name: "Kristin Watson", topic: "Double Entry Framework", time: "10.30-12.00" },
    { name: "Cody Fisher", topic: "Indian Contract Act 1872", time: "13.00-14.00" },
    { name: "Jacob Jones", topic: "Law of Demand Exceptions", time: "16.00-17.00" }
  ]
};

const SYLLABUS_COURSES = {
  "10th": [
    { id: "10-sci-1", title: "Refraction & Optical Lenses", desc: "Formulas, ray diagrams, and magnification indices matching standard board expectations.", difficulty: "Medium" },
    { id: "10-math-1", title: "Irrational Real Number Proofs", desc: "Master contradiction methods to prove theorem values step-by-step.", difficulty: "Hard" },
    { id: "10-sci-2", title: "Chemical Balancing Equations", desc: "Conservation of mass methodologies applied across active structural elements.", difficulty: "Easy" }
  ],
  "12th": [
    { id: "12-phy-1", title: "Electromagnetic Flux Arrays", desc: "Gauss's laws, integration bounds, and vector surface metrics.", difficulty: "Hard" },
    { id: "12-acc-1", title: "Partnership Balance Adjustments", desc: "Revaluation accounts, goodwill computations, and premium asset distributions.", difficulty: "Medium" },
    { id: "12-eco-1", title: "Macroeconomics Inflation Gaps", desc: "Monetary policy thresholds, central banking rules, and demand equilibrium equations.", difficulty: "Medium" }
  ],
  "CA Foundation": [
    { id: "ca-acc-1", title: "Double Entry Framework Records", desc: "Ledgers, trial balances, and foundational framework specifications.", difficulty: "Medium" },
    { id: "ca-law-1", title: "Indian Contract Act 1872", desc: "Valid configurations, considerations, and structural legal prerequisites.", difficulty: "Hard" },
    { id: "ca-eco-1", title: "Market Exceptions Matrices", desc: "Analysis of the Law of Demand, utility frontiers, and elasticities.", difficulty: "Easy" }
  ]
};

// Available subjects mapped dynamically based on selected syllabus track
const TRACK_SUBJECTS = {
  "10th": ["Science", "Mathematics", "Social Science"],
  "12th": ["Physics", "Accountancy", "Economics"],
  "CA Foundation": ["Principles of Accounting", "Business Laws", "Business Economics"]
};

const TRANSLATIONS = {
  "English": {
    welcomeTitle: "Welcome to Vidya AI",
    welcomeSub: "Your premium hyper-personalized conceptual mentor.",
    inputLabelName: "What is your full name?",
    inputPlaceholderName: "E.g., Priyanka or Aarav...",
    inputLabelTrack: "Select Your Syllabus Track",
    inputLabelSubject: "Select Core Target Subject",
    inputLabelLang: "Preferred Explanation Language",
    btnLaunch: "Enter Personal Dashboard",
    tabDashboard: "Dashboard",
    tabCourses: "Courses",
    tabPricing: "Pricing",
    tabSupport: "Support",
    statTitle: "Progress Statistics",
    statSub: "Total Learning Metrics",
    statStreak: "Day Streak",
    statQueries: "Queries",
    statUpcoming: "Up Coming",
    lectureTitle: "Syllabus Lectures",
    lectureBadge: "Active",
    heroBadgeTrack: "Active Track",
    heroBadgeConn: "Connected",
    heroDesc: "Access micro-steps engineered via your Gemini endpoint.",
    heroBtn: "Open Live Interaction Space",
    configTitle: "Tutor Configuration State",
    configDeep: "Deep Dive",
    configQuiz: "Quiz",
    configAnalogy: "Analogy",
    chartTitle: "Weekly Usage",
    chartSub: "Last 7 days",
    chartMetric: "Hours active",
    focusTitle: "By Platform Focus",
    nodesTitle: "Available Curriculum Nodes",
    nodesSub: "Select an active concept card to launch a direct tutoring lecture overlay.",
    nodesBtn: "Launch Lecture Node",
    pricingTitle: "Transparent Subscription Tiers",
    supportTitle: "Help Desk Terminal",
    workspaceHeaderChat: "VIDYA INTELLIGENT WORKSPACE",
    workspaceHeaderQuiz: "VIDYA KAHOOT CHAMPIONSHIP",
    workspaceScore: "Score",
    workspaceActiveQuestion: "Active Question",
    workspaceLockIn: "LOCK IN",
    inputPlaceholderChat: "Query Vidya AI about your modules...",
    inputPlaceholderQuiz: "Type your quiz answer or response here..."
  },
  "Hindi": {
    welcomeTitle: "विद्या AI में आपका स्वागत है",
    welcomeSub: "आपका व्यक्तिगत वैचारिक गुरु।",
    inputLabelName: "आपका पूरा नाम क्या है?",
    inputPlaceholderName: "जैसे, प्रियंका या आरव...",
    inputLabelTrack: "अपना पाठ्यक्रम चुनें",
    inputLabelSubject: "मुख्य विषय चुनें",
    inputLabelLang: "पसंदीदा भाषा",
    btnLaunch: "डैशबोर्ड दर्ज करें",
    tabDashboard: "डैशबोर्ड",
    tabCourses: "पाठ्यक्रम",
    tabPricing: "मूल्य निर्धारण",
    tabSupport: "सहायता",
    statTitle: "प्रगति सांख्यिकी",
    statSub: "कुल मेट्रिक्स",
    statStreak: "दिन की स्ट्रीक",
    statQueries: "प्रश्न",
    statUpcoming: "आने वाले",
    lectureTitle: "व्याख्यान",
    lectureBadge: "सक्रिय",
    heroBadgeTrack: "सक्रिय ट्रैक",
    heroBadgeConn: "जुड़ा हुआ",
    heroDesc: "जेमिनी द्वारा संचालित माइक्रो-स्टेप्स तक पहुंचें।",
    heroBtn: "लाइव स्पेस खोलें",
    configTitle: "ट्यूटर कॉन्फ़िगरेशन",
    configDeep: "गहरा अध्ययन",
    configQuiz: "प्रश्नोत्तरी",
    configAnalogy: "उपमा",
    chartTitle: "साप्ताहिक उपयोग",
    chartSub: "पिछले 7 दिन",
    chartMetric: "सक्रिय घंटे",
    focusTitle: "मंच फोकस",
    nodesTitle: "उपलब्ध पाठ्यक्रम नोड्स",
    nodesSub: "सीधे ट्यूशन शुरू करने के लिए एक कार्ड चुनें।",
    nodesBtn: "व्याख्यान शुरू करें",
    pricingTitle: "सदस्यता",
    supportTitle: "सहायता डेस्क",
    workspaceHeaderChat: "विद्या स्मार्ट वर्कस्पेस",
    workspaceHeaderQuiz: "विद्या कहूत चैम्पियनशिप",
    workspaceScore: "स्कोर",
    workspaceActiveQuestion: "सक्रिय प्रश्न",
    workspaceLockIn: "लॉक करें",
    inputPlaceholderChat: "विद्या AI से पूछें...",
    inputPlaceholderQuiz: "अपना उत्तर यहाँ टाइप करें..."
  },
  "Gujarati / Vagad": {
    welcomeTitle: "વિદ્યા AI માં આપનું સ્વાગત છે",
    welcomeSub: "તમારું વ્યક્તિગત માર્ગદર્શક.",
    inputLabelName: "તમારું પૂરું નામ શું છે?",
    inputPlaceholderName: "દા.ત., પ્રિયંકા અથવા આરવ...",
    inputLabelTrack: "તમારો કોર્સ પસંદ કરો",
    inputLabelSubject: "મુખ્ય વિષય પસંદ કરો",
    inputLabelLang: "પસંદીદા ભાષા",
    btnLaunch: "ડેશબોર્ડ દાખલ કરો",
    tabDashboard: "ડેશબોર્ડ",
    tabCourses: "અભ્યાસક્રમો",
    tabPricing: "કિંમત",
    tabSupport: "આધાર",
    statTitle: "પ્રગતિના આંકડા",
    statSub: "કુલ મેટ્રિક્સ",
    statStreak: "દિવસની સ્ટ્રીક",
    statQueries: "પ્રશ્નો",
    statUpcoming: "આગામી",
    lectureTitle: "વ્યાખ્યાનો",
    lectureBadge: "સક્રિય",
    heroBadgeTrack: "સક્રિય ટ્રેક",
    heroBadgeConn: "જોડાયેલ",
    heroDesc: "જેમિની દ્વારા સંચાલિત માઇક્રો-સ્ટેપ્સ ઍક્સેસ કરો.",
    heroBtn: "લાઇવ સ્પેસ ખોલો",
    configTitle: "ટ્યુટર રૂપરેખાંકન",
    configDeep: "ઊંડો અભ્યાસ",
    configQuiz: "ક્વિઝ",
    configAnalogy: "સામ્યતા",
    chartTitle: "સાપ્તાહિક ઉપયોગ",
    chartSub: "છેલ્લા 7 દિવસ",
    chartMetric: "સક્રિય કલાકો",
    focusTitle: "પ્લેટફોર્મ ફોકસ",
    nodesTitle: "ઉપલબ્ધ અભ્યાસક્રમ",
    nodesSub: "ટ્યુશન શરૂ કરવા માટે કાર્ડ પસંદ કરો.",
    nodesBtn: "વ્યાખ્યાન શરૂ કરો",
    pricingTitle: "સબ્સ્ક્રિપ્શન",
    supportTitle: "હેલ્પ ડેસ્ક",
    workspaceHeaderChat: "વિદ્યા સ્માર્ટ વર્કસ્પેસ",
    workspaceHeaderQuiz: "વિદ્યા ક્વિઝ",
    workspaceScore: "સ્કોર",
    workspaceActiveQuestion: "સક્રિય પ્રશ્ન",
    workspaceLockIn: "લૉક કરો",
    inputPlaceholderChat: "વિદ્યા AI ને પૂછો...",
    inputPlaceholderQuiz: "તમારો જવાબ અહીં લખો..."
  }
};

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("10th");
  const [subject, setSubject] = useState("");
  const [language, setLanguage] = useState("English");
  const [mode, setMode] = useState("learn");
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [profileStats, setProfileStats] = useState({ totalQuestionsAsked: 0, currentStreak: 1 });
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [supportSubmitted, setSupportSubmitted] = useState(false);
  const chatEndRef = useRef(null);
  const [quizScore, setQuizScore] = useState(0);

  const t = (key) => TRANSLATIONS[language]?.[key] || TRANSLATIONS["English"]?.[key] || key;

  // Sync default subject whenever grade track updates
  useEffect(() => {
    setSubject(TRACK_SUBJECTS[grade][0]);
  }, [grade]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, isWorkspaceOpen]);

  const startTutorSession = async () => {
    if (!name.trim()) return;
    
    try {
      const res = await fetch(`${BACKEND_URL}/api/profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, grade: grade, subject: subject })
      });
      const data = await res.json();
      if (data && !data.error) {
        setProfileStats({
          totalQuestionsAsked: data.totalQuestionsAsked || 0,
          currentStreak: data.currentStreak || 1
        });
      }
    } catch (e) {
      console.error("Profile cache initialization handled.");
    }

    let welcomeGreeting = `Namaste ${name}! I am Vidya, your personal AI tutor. `;
    if (language === "Hindi") welcomeGreeting = `नमस्ते ${name}! `;
    if (language === "Gujarati / Vagad") welcomeGreeting = `નમસ્તે ${name}! `;
    
    setMessages([
      { 
        role: "assistant", 
        content: `${welcomeGreeting}I have customized your dashboard for **${grade} ${subject}**, and I will explain concepts primarily in **${language}**. Click the button to launch your environment!` 
      }
    ]);
    setScreen("dashboard");
  };

  const handleEnvironmentModeSwitch = async (targetMode) => {
    setMode(targetMode);
    setIsWorkspaceOpen(true);
    setLoading(true);
    let automatedPrompt = "";
    if (targetMode === "quiz") {
      automatedPrompt = `Let's begin! Please initiate an interactive multiple-choice Socratic quiz covering my active ${grade} syllabus track for the subject: ${subject}. Ask me exactly one single question with options labeled clearly as A), B), C), D) in ${language} and wait for my answer. Do not give the solution away!`;
    } else if (targetMode === "confused") {
      automatedPrompt = `I am feeling confused about a topic in my ${grade} ${subject} curriculum. Give me a highly creative, clear real-world analogy in ${language} for a tough topic to simplify things!`;
    } else {
      automatedPrompt = `Let's switch back to standard Conceptual Deep-Dive mode for my ${grade} ${subject} studies in ${language}.`;
    }
    const automatedTurns = [{ role: "user", content: automatedPrompt }];
    setMessages(automatedTurns);
    try {
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: automatedTurns,
          name: name,
          grade: grade,
          subject: subject,
          language: language,
          mode: targetMode
        })
      });
      const data = await response.json();
      setMessages([...automatedTurns, { role: "assistant", content: data.reply || "Something went wrong." }]);
      setProfileStats(prev => ({ ...prev, totalQuestionsAsked: prev.totalQuestionsAsked + 1 }));
    } catch (err) {
      setMessages([...automatedTurns, { role: "assistant", content: "Mode initialization timeout. Please try again!" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (explicitText) => {
    const textToSubmit = explicitText || input;
    if (!textToSubmit.trim()) return;
    if (mode === "quiz" && !explicitText) {
      setQuizScore(prev => prev + 120);
    }
    const updatedHistory = [...messages, { role: "user", content: textToSubmit }];
    setMessages(updatedHistory);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedHistory,
          name: name,
          grade: grade,
          subject: subject,
          language: language,
          mode: mode
        })
      });
      const data = await response.json();
      setMessages([...updatedHistory, { role: "assistant", content: data.reply || "Something went wrong." }]);
      setProfileStats(prev => ({ ...prev, totalQuestionsAsked: prev.totalQuestionsAsked + 1 }));
    } catch (err) {
      setMessages([...updatedHistory, { role: "assistant", content: "Network connection breakdown. Let's send again!" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKahootPadClick = (optionLetter) => {
    setQuizScore(prev => prev + 280);
    handleSendMessage(`My answer is Option ${optionLetter}. Evaluate this step-by-step and tell me if I'm right!`);
  };

  const triggerCourseLesson = (topicTitle) => {
    setIsWorkspaceOpen(true);
    handleSendMessage(`Let's start the course lecture on: "${topicTitle}". Give me an introduction first.`);
  };

  return (
    <div className="min-h-screen w-full bg-[#07080b] text-slate-100 font-['Plus_Jakarta_Sans'] flex flex-col items-center justify-start py-6 md:py-12 px-4 overflow-y-auto overflow-x-hidden relative select-none">
      
      {/* Background Blurs */}
      <div className="fixed pointer-events-none inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px] animate-mesh-1"></div>
        <div className="absolute bottom-[-15%] right-[-10%] w-[700px] h-[700px] bg-purple-500/10 rounded-full blur-[160px] animate-mesh-2"></div>
      </div>

      <div className="w-full max-w-md md:max-w-6xl z-10">
        
        {/* PHASE 1: WELCOME ONBOARDING HUB WITH SUBJECT PICKER */}
        {screen === "welcome" && (
          <div className="backdrop-blur-3xl bg-slate-950/45 border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.7)] max-w-md mx-auto relative overflow-hidden animate-fade-in glass-specular">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
            
            <div className="text-center mb-6">
              <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent font-['Space_Grotesk']">{t("welcomeTitle")}</h1>
              <p className="text-slate-400 mt-1 text-sm font-medium">{t("welcomeSub")}</p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 px-1">{t("inputLabelName")}</label>
                <input 
                  type="text" 
                  placeholder={t("inputPlaceholderName")}
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all duration-300 placeholder:text-slate-700 font-medium text-sm text-white"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 px-1">{t("inputLabelTrack")}</label>
                <div className="grid grid-cols-3 gap-2">
                  {["10th", "12th", "CA Foundation"].map((tTrack) => (
                    <button
                      key={tTrack}
                      className={`p-3 rounded-xl border text-xs font-bold tracking-tight transition-all duration-300 active:scale-95 ease-spring ${grade === tTrack ? 'bg-cyan-600 text-white border-cyan-400 shadow-xl shadow-cyan-500/20' : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'}`}
                      onClick={() => setGrade(tTrack)}
                    >
                      {tTrack}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 px-1">{t("inputLabelSubject")}</label>
                <div className="grid grid-cols-1 gap-1.5">
                  <select 
                    className="w-full px-4 py-3.5 rounded-xl bg-[#14161d] border border-white/10 text-xs font-bold tracking-wide outline-none text-slate-300 focus:border-cyan-500 transition-all"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    {TRACK_SUBJECTS[grade]?.map((subNode) => (
                      <option key={subNode} value={subNode}>{subNode}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 px-1">{t("inputLabelLang")}</label>
                <div className="grid grid-cols-3 gap-2">
                  {["English", "Hindi", "Gujarati / Vagad"].map((lLang) => (
                    <button
                      key={lLang}
                      className={`p-3 rounded-xl border text-xs font-bold tracking-tight transition-all duration-300 active:scale-95 ease-spring ${language === lLang ? 'bg-purple-600 text-white border-purple-400 shadow-xl shadow-purple-500/20' : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'}`}
                      onClick={() => setLanguage(lLang)}
                    >
                      {lLang}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 font-bold tracking-wide shadow-xl shadow-cyan-600/20 transition-all duration-300 active:scale-[0.98] ease-spring disabled:opacity-40 disabled:pointer-events-none text-sm text-white"
                disabled={!name.trim()}
                onClick={startTutorSession}
              >
                {t("btnLaunch")}
              </button>
            </div>
          </div>
        )}

        {/* PHASE 2: MASTER DEPLOYED PLATFORM HUB */}
        {screen === "dashboard" && (
          <div className="w-full space-y-6 animate-fade-in transition-all duration-500 ease-fluid">
            
            {/* NAVIGATION BAR */}
            <header className="backdrop-blur-2xl bg-[#14161d]/60 border border-white/10 rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
              <div className="flex items-center gap-3">
                <span className="font-['Space_Grotesk'] font-bold tracking-tight text-base bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Vidya.OS</span>
              </div>
              
              <nav className="hidden md:flex items-center gap-1.5">
                {["Dashboard", "Courses", "Pricing", "Support"].map((item) => (
                  <button 
                    key={item} 
                    className={`px-4 py-2 rounded-full text-xs font-semibold tracking-tight transition-all duration-300 hover:scale-105 active:scale-95 ease-spring ${activeTab === item ? 'bg-white/10 text-white border border-white/10 shadow-inner' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    onClick={() => { setActiveTab(item); setSupportSubmitted(false); }}
                  >
                    {t(`tab${item}`)}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-full pr-4 pl-2 py-1.5">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-xs shadow-md">
                  {name[0].toUpperCase()}
                </div>
                <span className="text-xs font-bold text-slate-300 tracking-tight">{name} ({subject})</span>
              </div>
            </header>

            {/* TAB ENGINE CONTENT SWITCH LOGIC ROUTER */}
            {activeTab === "Dashboard" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
                
                {/* COLUMN 1 */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="backdrop-blur-3xl bg-[#14161d]/60 border border-white/10 rounded-[2rem] p-6 shadow-xl relative overflow-hidden group hover:border-white/20 transition-all duration-300 glass-specular">
                    <h3 className="text-slate-400 font-bold tracking-wider text-[10px] uppercase opacity-60">{t("statTitle")}</h3>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold tracking-tight font-['Space_Grotesk']">
                        {profileStats.totalQuestionsAsked > 0 ? Math.min(64 + profileStats.totalQuestionsAsked, 99) : 64}%
                      </span>
                      <span className="text-xs text-slate-500 font-semibold">{t("statSub")}</span>
                    </div>
                    
                    <div className="mt-4 flex h-2 w-full gap-1 rounded-full overflow-hidden bg-white/5">
                      <div className="bg-lime-500 w-[20%] transition-all duration-500"></div>
                      <div className="bg-cyan-500 w-[35%] transition-all duration-500"></div>
                      <div className="bg-amber-500 w-[45%] transition-all duration-500"></div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mt-6">
                      {[
                        { count: profileStats.currentStreak, label: t("statStreak"), color: "bg-lime-500/20 text-lime-400 border border-lime-500/20" },
                        { count: profileStats.totalQuestionsAsked, label: t("statQueries"), color: "bg-cyan-500/20 text-cyan-400 border border-cyan-500/20" },
                        { count: 14, label: t("statUpcoming"), color: "bg-amber-500/20 text-amber-400 border border-amber-500/20" }
                      ].map((stat, idx) => (
                        <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-3 text-center transition-all duration-300 hover:bg-white/10 hover:scale-105 ease-spring">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-black ${stat.color}`}>{stat.count}</span>
                          <p className="text-[10px] text-slate-500 font-bold tracking-tight mt-2">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="backdrop-blur-3xl bg-[#14161d]/60 border border-white/10 rounded-[2rem] p-6 shadow-xl hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-slate-400 font-bold tracking-wider text-[10px] uppercase opacity-60">{t("lectureTitle")}</h3>
                      <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20 tracking-wider uppercase">{t("lectureBadge")}</span>
                    </div>
                    <div className="space-y-3">
                      {MENTORS[grade]?.map((item, idx) => (
                        <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-4 transition-all duration-300 hover:bg-white/10 group ease-spring cursor-pointer" onClick={() => triggerCourseLesson(item.topic)}>
                          <span className="text-[10px] font-mono font-bold tracking-wider text-slate-500 block uppercase">{item.time}</span>
                          <h4 className="text-sm font-bold text-slate-200 mt-1 tracking-tight group-hover:text-cyan-400 transition-colors">{item.topic}</h4>
                          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
                            <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[9px] font-black">M</div>
                            <span className="text-xs text-slate-400 font-medium">{item.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* COLUMN 2 */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="backdrop-blur-3xl bg-[#14161d]/60 border border-white/10 rounded-[2rem] p-6 shadow-xl flex flex-col justify-between h-full min-h-[340px] relative overflow-hidden group hover:border-white/20 transition-all duration-300 glass-specular">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>
                    
                    <div>
                      <div className="flex gap-2">
                        <span className="text-[9px] font-bold px-2.5 py-1 rounded-md bg-lime-500/10 text-lime-400 border border-lime-500/20 uppercase tracking-widest">{t("heroBadgeTrack")}</span>
                        <span className="text-[9px] font-bold px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase tracking-widest">{t("heroBadgeConn")}</span>
                      </div>
                      
                      <h2 className="text-xl font-extrabold text-slate-100 tracking-tight mt-4 font-['Space_Grotesk'] leading-snug">
                        {grade === "CA Foundation" ? "Principles & Frameworks of Accounting" : grade === "12th" ? "Advanced Syllabus Concepts" : "Core Mathematics & Science Foundations"}
                      </h2>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed opacity-70">
                        {t("heroDesc")}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4">
                      <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex items-center justify-between shadow-inner">
                        <span className="text-xs text-slate-400 font-semibold tracking-tight">Active Engine Variant</span>
                        <span className="text-xs text-amber-400 font-bold font-mono">gemini-1.5-flash</span>
                      </div>

                      <button 
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-600 hover:opacity-95 text-white font-bold tracking-tight text-xs uppercase shadow-2xl shadow-blue-500/15 transition-all duration-300 active:scale-95 ease-spring"
                        onClick={() => setIsWorkspaceOpen(true)}
                      >
                        {t("heroBtn")}
                      </button>
                    </div>
                  </div>

                  <div className="backdrop-blur-3xl bg-[#14161d]/60 border border-white/10 rounded-[2rem] p-5 shadow-xl">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 px-1 mb-3">{t("configTitle")}</span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'learn', label: t("configDeep") },
                        { id: 'quiz', label: t("configQuiz") },
                        { id: 'confused', label: t("configAnalogy") }
                      ].map((m) => (
                        <button
                          key={m.id}
                          className={`py-2.5 px-1 text-center rounded-xl border text-xs font-bold tracking-tight transition-all duration-300 active:scale-95 ease-spring ${mode === m.id ? 'bg-cyan-600/20 border-cyan-500/40 text-cyan-400 shadow-md' : 'bg-transparent border-transparent text-slate-400 hover:bg-white/5'}`}
                          onClick={() => handleEnvironmentModeSwitch(m.id)}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* COLUMN 3 */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="backdrop-blur-3xl bg-[#14161d]/60 border border-white/10 rounded-[2rem] p-6 shadow-xl hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <h3 className="text-slate-400 font-bold tracking-wider text-[10px] uppercase opacity-60">{t("chartTitle")}</h3>
                      <span className="text-xs text-slate-500 font-medium">{t("chartSub")}</span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold tracking-tight font-['Space_Grotesk']">24.9</span>
                      <span className="text-xs text-slate-500 font-medium">{t("chartMetric")}</span>
                    </div>

                    <div className="mt-8 flex items-end justify-between h-28 px-2 relative z-10">
                      <div className="absolute inset-x-0 bottom-6 border-b border-white/5 -z-10"></div>
                      {[
                        { day: "Mon", h: "h-12", act: false },
                        { day: "Tue", h: "h-16", act: false },
                        { day: "Wed", h: "h-20", act: false },
                        { day: "Thu", h: "h-14", act: false },
                        { day: "Fri", h: "h-28 bg-slate-100", act: true },
                        { day: "Sat", h: "h-16", act: false },
                        { day: "Sun", h: "h-24", act: false }
                      ].map((bar, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-2 flex-1 group cursor-pointer">
                          <div className={`w-3.5 ${bar.h} rounded-full transition-all duration-500 ease-out transform origin-bottom scale-y-100 group-hover:scale-y-110 ${bar.act ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.4)]' : 'bg-white/10'}`}></div>
                          <span className="text-[10px] font-medium text-slate-500 tracking-tight">{bar.day}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="backdrop-blur-3xl bg-[#14161d]/60 border border-white/10 rounded-[2rem] p-6 shadow-xl hover:border-white/20 transition-all duration-300">
                    <h3 className="text-slate-400 font-bold tracking-wider text-[10px] uppercase opacity-60 mb-4">{t("focusTitle")}</h3>
                    <div className="space-y-3.5">
                      {[
                        { label: "Core Conceptual Lessons", val: "12.5 h", lessons: "8 Modules" },
                        { label: "Socratic Quiz Stream", val: "18.6 h", lessons: "5 Modules" },
                        { label: "Doubt Analogy Engines", val: "4.2 h", lessons: "3 Modules" }
                      ].map((plat, idx) => (
                        <div key={idx} className="flex items-center justify-between p-1.5 rounded-xl transition-all duration-300 hover:bg-white/5 cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${idx === 0 ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-slate-500'}`}> </div>
                            <div>
                              <span className="block text-xs font-bold text-slate-200 tracking-tight">{plat.label}</span>
                              <span className="block text-[10px] text-slate-500 font-semibold tracking-wide mt-0.5">{plat.lessons}</span>
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold text-slate-400 tracking-tight">{plat.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* PHASE 3: GEMINI UI / WORKSPACE */}
        {isWorkspaceOpen && (
          <div className="fixed inset-0 z-50 flex flex-col bg-[#0e0e10] text-slate-200 animate-[fadeIn_0.2s_ease-out]">
            
            {/* Minimal Mobile Header */}
            <header className="flex justify-between items-center p-4 z-20">
              <button 
                onClick={() => setIsWorkspaceOpen(false)}
                className="p-2 text-white/80 hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5 cursor-pointer transition">
                <span className="text-sm font-medium">Flash Extended</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {mode === "quiz" && (
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 px-3 py-1 rounded-full font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20 transform scale-105">
                  Pts: {quizScore}
                </div>
              )}
            </header>

            {/* Main Content Area / Chat History */}
            <main className="flex-1 flex flex-col items-center justify-start p-4 z-10 overflow-y-auto scrollbar-thin">
              
              {/* Initial Greeting State */}
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
                    <svg width="48" height="48" viewBox="0 0 24 24" className="relative z-10 animate-pulse">
                      <defs>
                        <linearGradient id="sparkleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#4285f4" />
                          <stop offset="33%" stopColor="#9b72cb" />
                          <stop offset="66%" stopColor="#d96570" />
                          <stop offset="100%" stopColor="#f4b400" />
                        </linearGradient>
                      </defs>
                      <path fill="url(#sparkleGradient)" d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5Z" />
                    </svg>
                  </div>
                  <h1 className="text-3xl font-normal text-center text-white/90 tracking-tight max-w-[280px]">
                    What can I help with, {name}?
                  </h1>
                </div>
              )}

              {/* Chat Bubble Rendering */}
              <div className="w-full max-w-3xl space-y-5 pb-6">
                {mode !== "quiz" && messages.map((msg, i) => (
                  <div key={i} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-[fadeIn_0.3s_ease-out]`}>
                    <div className={`max-w-[85%] px-5 py-4 leading-relaxed text-[15px] shadow-sm whitespace-pre-wrap ${msg.role === 'user' ? 'bg-[#2a2b32] text-white rounded-2xl rounded-tr-sm' : 'text-white/90'}`}>
                      {msg.content}
                    </div>
                  </div>
                ))}

                {mode === "quiz" && (
                  <div className="w-full flex flex-col justify-start items-center h-full space-y-6 mt-4">
                    <div className="w-full p-2 text-left relative">
                      <span className="text-[10px] uppercase font-black tracking-widest text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-md border border-cyan-500/20 mb-2 inline-block">Active Question</span>
                      <p className="text-lg md:text-xl font-medium tracking-tight text-white mt-2 max-w-3xl mx-auto leading-snug whitespace-pre-wrap text-left">
                        {[...messages].reverse().find(m => m.role === 'assistant')?.content.replace(/^[ \s]*/, '') || "Preparing question node..."}
                      </p>
                    </div>

                    {!loading && (
                      <div className="grid grid-cols-1 gap-3 w-full max-w-md pt-4">
                        {['A', 'B', 'C', 'D'].map((letter, idx) => (
                          <button 
                            key={letter}
                            onClick={() => handleKahootPadClick(letter)}
                            className="bg-[#1e1f24] hover:bg-[#2a2b32] active:scale-[0.98] border border-white/10 text-white flex items-center justify-between px-6 py-4 rounded-2xl text-base font-medium tracking-tight transition-all ease-spring"
                          >
                            <span className="uppercase tracking-wider font-bold">Option {letter}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {loading && (
                  <div className="flex w-full justify-start py-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" className="animate-spin ml-4">
                      <defs>
                        <linearGradient id="loadGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#4285f4" />
                          <stop offset="100%" stopColor="#9b72cb" />
                        </linearGradient>
                      </defs>
                      <path fill="url(#loadGradient)" d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5Z" />
                    </svg>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
            </main>

            {/* Bottom Input Bar Styled like Gemini App */}
            <div className="p-4 z-20 w-full max-w-3xl mx-auto mb-2 bg-[#0e0e10]">
              <div className="bg-[#1e1f24] rounded-[2rem] flex flex-col justify-end min-h-[60px] p-2 pr-3 shadow-lg border border-white/5">
                <div className="flex items-center w-full">
                  <button className="p-3 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                  
                  <input 
                    type="text" 
                    placeholder={mode === 'quiz' ? t("inputPlaceholderQuiz") : "Ask Vidya..."}
                    className="flex-1 bg-transparent text-white px-2 py-3 outline-none placeholder:text-white/40 text-[15px]"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !loading && handleSendMessage()}
                    disabled={loading}
                  />
                  
                  <div className="flex items-center gap-1">
                    <button className="p-3 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    </button>
                    {input.trim() ? (
                      <button 
                        onClick={() => handleSendMessage()}
                        disabled={loading}
                        className="p-3 text-blue-400 hover:text-blue-300 transition-colors rounded-full hover:bg-blue-500/10"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M2 21L23 12L2 3V10L17 12L2 14V21Z" />
                        </svg>
                      </button>
                    ) : (
                      <button className="p-3 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}