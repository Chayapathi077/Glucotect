import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Flame, Baby, Activity, Trash2, History, Home, 
  Phone, Info, X, Mail, MessageSquare, Calculator, 
  CheckCircle, ArrowLeft, ShieldAlert, Heart, Filter, 
  Eye, Brain, Droplets, AlertTriangle, Printer
} from 'lucide-react';

export default function App() {
  // Splash Screen Animation Phases:
  // 0: Initial centered Blue Flame
  // 1: Studio Intro fading in "Spirit Services presents"
  // 2: Icon transition (Flame -> Baby) & fade out presents
  // 3: Text reveal ("Glucotect" next to Baby)
  // 4: Logo moves to Header (top-left)
  // 5: Main interface reveal
  const [phase, setPhase] = useState(0);

  // App Navigation state: 'input' | 'result' | 'records' | 'detailed_check' | 'detailed_report'
  const [view, setView] = useState('input');
  
  // Data states
  const [loading, setLoading] = useState(false);
  const [predictionData, setPredictionData] = useState(null);
  const [records, setRecords] = useState([]);
  const [detailedResults, setDetailedResults] = useState(null);

  // Modals state
  const [activeModal, setActiveModal] = useState(null); // 'contact' | 'privacy' | null

  // Input Form Data
  const [formData, setFormData] = useState({
    glucose: '',
    blood_pressure: '',
    skin_thickness: '',
    insulin: '',
    bmi: '',
    waist_circumference: '',
    diabetes_pedigree: '',
    age: ''
  });

  // Detailed Check Form Data
  const [detailedFormData, setDetailedFormData] = useState({
    // Cardio
    chest_pain: false, shortness_breath: false, irregular_heartbeat: false, swelling_legs: false, fatigue: false,
    cardio_blood_pressure: '', cholesterol: '',
    // Kidney
    proteinuria: false, swelling_ankles: false, fatigue_neph: false, nausea: false,
    creatinine_level: '', urine_output: '',
    // Eye
    blurred_vision: false, floaters: false, dark_spots: false, vision_loss: false, eye_pain: false,
    glucose_level: '', duration_diabetes: '',
    // Nerve
    numbness: false, tingling: false, burning_pain: false, muscle_weakness: false, balance_problems: false,
    // Liver
    abdominal_pain: false, fatigue_liver: false, nausea_liver: false, jaundice: false, swelling_abdomen: false,
    ast_level: '', alt_level: ''
  });

  // Splash Screen Timing Sequence
  // Phase 0 (0ms):    Flame logo appears centered — static
  // Phase 1 (600ms):  "Spirit Services" types in below logo + "presents" expands — 2 seconds total
  // Phase 2 (2600ms): Spirit Services fades out, Flame crossfades -> Heart at SAME position — 1.2s
  // Phase 3 (3800ms): Heart stays at center for 1 second — static
  // Phase 4 (4800ms): Heart+"Glucotect" group moves to top-left, Glucotect types in — simultaneously
  // Phase 5 (6300ms): Main app content reveals
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);      // Spirit Services types in below
    const t2 = setTimeout(() => setPhase(2), 2600);     // Text fades, Flame->Heart crossfade
    const t3 = setTimeout(() => setPhase(3), 3800);     // Heart at center, 1s pause
    const t4 = setTimeout(() => setPhase(4), 4800);     // Logo moves top-left + Glucotect types in
    const t5 = setTimeout(() => setPhase(5), 6300);     // Main app content reveals
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  // Fetch Records
  const fetchRecords = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/records');
      const data = await res.json();
      if (data.status === 'success') {
        setRecords(data.records);
      }
    } catch (err) {
      console.error("Error fetching records:", err);
    } finally {
      setLoading(false);
    }
  };

  // Submit Prediction
  const handlePredictSubmit = async (e) => {
    e.preventDefault();
    // Validate inputs
    const allFilled = Object.values(formData).every(val => val.toString().trim() !== '');
    if (!allFilled) return alert("Please fill in all health parameters.");

    setLoading(true);
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.status === 'success') {
        setPredictionData(data);
        setView('result');
      } else {
        alert("Error: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to process prediction. Please check if your server is running.");
    } finally {
      setLoading(false);
    }
  };

  // Submit Detailed Prediction
  const handleDetailedPredictSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Map React state to Python backend API names
      const payload = {
        chest_pain: detailedFormData.chest_pain ? 1 : 0,
        shortness_breath: detailedFormData.shortness_breath ? 1 : 0,
        irregular_heartbeat: detailedFormData.irregular_heartbeat ? 1 : 0,
        swelling_legs: detailedFormData.swelling_legs ? 1 : 0,
        fatigue: detailedFormData.fatigue ? 1 : 0,
        blood_pressure: detailedFormData.cardio_blood_pressure || 0,
        cholesterol: detailedFormData.cholesterol || 0,
        proteinuria: detailedFormData.proteinuria ? 1 : 0,
        swelling_ankles: detailedFormData.swelling_ankles ? 1 : 0,
        fatigue_neph: detailedFormData.fatigue_neph ? 1 : 0,
        nausea: detailedFormData.nausea ? 1 : 0,
        creatinine_level: detailedFormData.creatinine_level || 0,
        urine_output: detailedFormData.urine_output || 0,
        blurred_vision: detailedFormData.blurred_vision ? 1 : 0,
        floaters: detailedFormData.floaters ? 1 : 0,
        dark_spots: detailedFormData.dark_spots ? 1 : 0,
        vision_loss: detailedFormData.vision_loss ? 1 : 0,
        eye_pain: detailedFormData.eye_pain ? 1 : 0,
        glucose_level: detailedFormData.glucose_level || 0,
        duration_diabetes: detailedFormData.duration_diabetes || 0,
        numbness: detailedFormData.numbness ? 1 : 0,
        tingling: detailedFormData.tingling ? 1 : 0,
        burning_pain: detailedFormData.burning_pain ? 1 : 0,
        muscle_weakness: detailedFormData.muscle_weakness ? 1 : 0,
        balance_problems: detailedFormData.balance_problems ? 1 : 0,
        abdominal_pain: detailedFormData.abdominal_pain ? 1 : 0,
        fatigue_liver: detailedFormData.fatigue_liver ? 1 : 0,
        nausea_liver: detailedFormData.nausea_liver ? 1 : 0,
        jaundice: detailedFormData.jaundice ? 1 : 0,
        swelling_abdomen: detailedFormData.swelling_abdomen ? 1 : 0,
        ast_level: detailedFormData.ast_level || 0,
        alt_level: detailedFormData.alt_level || 0
      };

      const res = await fetch('/api/run-detailed-prediction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.status === 'success') {
        setDetailedResults(data.results);
        setView('detailed_report');
      } else {
        alert("Error: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit detailed check.");
    } finally {
      setLoading(false);
    }
  };

  // Delete Record
  const handleDeleteRecord = async (id) => {
    if (!confirm("Are you sure you want to delete this assessment record?")) return;
    try {
      const res = await fetch(`/api/delete_record/${id}`, { method: 'POST' });
      const data = await res.json();
      if (data.status === 'success') {
        fetchRecords();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // String animation helper
  const renderLetters = (text, delayFactor = 0.04) => {
    return text.split('').map((letter, i) => (
      <motion.span
        key={i}
        initial={{ filter: 'blur(12px)', opacity: 0 }}
        animate={{ filter: 'blur(0px)', opacity: 1 }}
        transition={{ duration: 0.8, delay: i * delayFactor, ease: 'easeOut' }}
      >
        {letter === ' ' ? '\u00A0' : letter}
      </motion.span>
    ));
  };

  // Splash Screen component
  const showSplash = phase < 5;

  return (
    <div className="font-sans text-white min-h-screen relative flex flex-col justify-between overflow-x-hidden">
      
      {/* BACKGROUND GRAPHICS */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" />

      {/* 1. CINEMATIC SPLASH SCREEN & LOGO FLUID TRANSITIONS */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #b300b3 0%, #d4006a 50%, #ff007f 100%)' }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          >

            {/* ===== PHASE 0-3: Logo stays perfectly centered — NO movement ===== */}
            {phase < 4 && (
              /* relative container: icon is in normal flow; text is absolute so it NEVER shifts the icon */
              <div className="relative flex items-center justify-center">

                {/* Icon box — purple glassy, STATIC */}
                <div
                  className="w-24 h-24 rounded-3xl flex items-center justify-center border border-white/20 shadow-[0_8px_40px_rgba(180,80,255,0.35)]"
                  style={{ background: 'rgba(160, 80, 240, 0.35)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
                >
                  <AnimatePresence mode="wait">
                    {phase < 2 ? (
                      <motion.div
                        key="flame"
                        initial={{ opacity: 1 }}
                        exit={{ filter: 'blur(14px)', scale: 0.4, opacity: 0, transition: { duration: 0.6 } }}
                      >
                        <Flame className="w-12 h-12 text-cyan-400 fill-cyan-400/40" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="heart"
                        initial={{ filter: 'blur(14px)', scale: 0.4, opacity: 0 }}
                        animate={{ filter: 'blur(0px)', scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Activity className="w-12 h-12 text-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Phase 1 only: Spirit Services + presents — ABSOLUTE so it never pushes icon */}
                <AnimatePresence>
                  {phase === 1 && (
                    <motion.div
                      className="absolute top-full mt-8 flex flex-col items-center whitespace-nowrap"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, filter: 'blur(8px)', transition: { duration: 0.35 } }}
                      transition={{ duration: 0.4 }}
                    >
                      {/* Spirit Services — bold, large, normal tracking (like the image) */}
                      <h2 className="text-5xl md:text-6xl font-bold tracking-normal text-white drop-shadow-lg">
                        {renderLetters('Spirit Services', 0.05)}
                      </h2>
                      {/* presents — thin uppercase, letter-spacing expands outward */}
                      <motion.p
                        initial={{ letterSpacing: '0.15em', opacity: 0 }}
                        animate={{ letterSpacing: '0.45em', opacity: 0.75 }}
                        transition={{ duration: 1.6, delay: 0.9, ease: 'easeOut' }}
                        className="text-[11px] font-light text-white/70 mt-3 uppercase tracking-widest"
                      >
                        presents
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            )}

            {/* ===== PHASE 4: Logo + "Glucotect" group moves from center -> top-left ===== */}
            {phase >= 4 && (
              <motion.div
                className="absolute flex items-center gap-3"
                initial={{ top: '50%', left: '50%', x: '-50%', y: '-50%' }}
                animate={{ top: '22px', left: '22px', x: '0%', y: '0%' }}
                transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1] }}
              >
                {/* Icon shrinks from 96px -> 44px as it travels to corner */}
                <motion.div
                  className="rounded-xl flex items-center justify-center border border-white/30"
                  style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(20px)' }}
                  initial={{ width: 96, height: 96, borderRadius: 16 }}
                  animate={{ width: 44, height: 44, borderRadius: 12 }}
                  transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1] }}
                >
                  <motion.div
                    initial={{ scale: 2.0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1] }}
                  >
                    <Activity className="w-6 h-6 text-white" />
                  </motion.div>
                </motion.div>

                {/* "Glucotect" appears instantly — bold, matches header exactly */}
                <span className="text-2xl font-bold tracking-normal text-white whitespace-nowrap">
                  Glucotect
                </span>
              </motion.div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

      {/* APP HEADER — mounts at phase 5, opacity 1 instantly so no double-reveal flicker */}
      {phase >= 5 && (
        <header className="absolute top-6 left-6 right-6 z-40 flex items-center justify-between pointer-events-auto">
          {/* Logo — instant, no fade, seamless handoff from splash animated logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('input')}>
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg border border-white/20"
              style={{ background: 'rgba(160, 80, 240, 0.35)', backdropFilter: 'blur(24px)' }}
            >
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-normal text-white">Glucotect</span>
          </div>

          {/* View Records button — fades in after splash */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {view !== 'records' && (
              <button
                onClick={() => { fetchRecords(); setView('records'); }}
                className="bg-white/15 hover:bg-white/25 border border-white/20 text-white font-medium py-2 px-4 rounded-xl transition duration-300 text-sm flex items-center gap-2 hover:scale-[1.02]"
              >
                <History className="w-4 h-4" /> View Records
              </button>
            )}
          </motion.div>
        </header>
      )}

      {/* 2. DYNAMIC WORKSPACE INTERFACE */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center px-6 py-28 w-full max-w-7xl mx-auto box-border">
        <AnimatePresence mode="wait">
          {phase >= 5 && (
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              
              {/* VIEW: INPUT DIABETES PREDICTOR FORM */}
              {view === 'input' && (
                <div className="w-full max-w-3xl glass p-8 md:p-12 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  
                  <form onSubmit={handlePredictSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Glucose */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-white mb-2">Glucose Level (mg/dL)</label>
                        <input 
                          type="number" 
                          required
                          min="20"
                          max="400"
                          value={formData.glucose}
                          onChange={e => setFormData({...formData, glucose: e.target.value})}
                          className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:ring-white/20 transition duration-300 outline-none w-full"
                          placeholder="e.g. 100"
                        />
                        <span className="text-[11px] text-white/75 mt-1.5 font-normal">Average range for healthy individuals: 70-140 mg/dL</span>
                      </div>

                      {/* Blood Pressure */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-white mb-2">Blood Pressure (mmHg)</label>
                        <input 
                          type="number" 
                          required
                          min="12"
                          max="180"
                          value={formData.blood_pressure}
                          onChange={e => setFormData({...formData, blood_pressure: e.target.value})}
                          className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:ring-white/20 transition duration-300 outline-none w-full"
                          placeholder="e.g. 80"
                        />
                        <span className="text-[11px] text-white/75 mt-1.5 font-normal">Average range for healthy individuals: 60-90 mmHg</span>
                      </div>

                      {/* Skin Thickness */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-white mb-2">Skin Thickness (mm)</label>
                        <input 
                          type="number" 
                          required
                          min="0"
                          max="99"
                          value={formData.skin_thickness}
                          onChange={e => setFormData({...formData, skin_thickness: e.target.value})}
                          className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:ring-white/20 transition duration-300 outline-none w-full"
                          placeholder="e.g. 20"
                        />
                        <span className="text-[11px] text-white/75 mt-1.5 font-normal">Average range for healthy individuals: 10-50 mm</span>
                      </div>

                      {/* Insulin */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-white mb-2">Insulin Level (mu U/ml)</label>
                        <input 
                          type="number" 
                          required
                          min="12"
                          max="1000"
                          value={formData.insulin}
                          onChange={e => setFormData({...formData, insulin: e.target.value})}
                          className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:ring-white/20 transition duration-300 outline-none w-full"
                          placeholder="e.g. 80"
                        />
                        <span className="text-[11px] text-white/75 mt-1.5 font-normal">Average range for healthy individuals: 20-200 mu U/ml</span>
                      </div>

                      {/* BMI */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-white mb-2">BMI (kg/m²)</label>
                        <input 
                          type="number" 
                          step="0.1"
                          required
                          min="12"
                          max="40"
                          value={formData.bmi}
                          onChange={e => setFormData({...formData, bmi: e.target.value})}
                          className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:ring-white/20 transition duration-300 outline-none w-full"
                          placeholder="e.g. 22.5"
                        />
                        <span className="text-[11px] text-white/75 mt-1.5 font-normal">Average range for healthy individuals: 18.5-24.9 kg/m²</span>
                      </div>

                      {/* Waist Circumference */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-white mb-2">Waist Circumference (cm)</label>
                        <input 
                          type="number" 
                          required
                          min="40"
                          max="300"
                          value={formData.waist_circumference}
                          onChange={e => setFormData({...formData, waist_circumference: e.target.value})}
                          className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:ring-white/20 transition duration-300 outline-none w-full"
                          placeholder="e.g. 85"
                        />
                        <span className="text-[11px] text-white/75 mt-1.5 font-normal">Average range for healthy individuals: 60-100 cm</span>
                      </div>

                      {/* Pedigree Function */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-white mb-2">Diabetes Pedigree Function</label>
                        <input 
                          type="number" 
                          step="0.001"
                          required
                          min="0.001"
                          max="4"
                          value={formData.diabetes_pedigree}
                          onChange={e => setFormData({...formData, diabetes_pedigree: e.target.value})}
                          className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:ring-white/20 transition duration-300 outline-none w-full"
                          placeholder="e.g. 0.47"
                        />
                        <span className="text-[11px] text-white/75 mt-1.5 font-normal">Average range for healthy individuals: 0.1-1.0</span>
                      </div>

                      {/* Age */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-white mb-2">Age (years)</label>
                        <input 
                          type="number" 
                          required
                          min="0"
                          max="120"
                          value={formData.age}
                          onChange={e => setFormData({...formData, age: e.target.value})}
                          className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:ring-white/20 transition duration-300 outline-none w-full"
                          placeholder="e.g. 35"
                        />
                        <span className="text-[11px] text-white/75 mt-1.5 font-normal">Average assessment range: 18-65 years</span>
                      </div>

                    </div>

                    <div className="text-center pt-6">
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="bg-white/25 hover:bg-white/35 border border-white/35 text-white font-semibold py-3 px-10 rounded-xl transition duration-300 flex items-center justify-center gap-2 text-sm uppercase tracking-widest hover:scale-[1.02] mx-auto"
                      >
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Evaluating...
                          </>
                        ) : (
                          <>
                            <Calculator className="w-4.5 h-4.5" /> PREDICT
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* VIEW: PREDICTION RESULT DISPLAY */}
              {view === 'result' && predictionData && (
                <div className="w-full max-w-3xl glass p-8 md:p-12 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  
                  <div className="text-center mb-8">
                    <h3 className="text-lg font-medium text-zinc-400 mb-1">Assessment Complete</h3>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Your Risk Profile</h2>
                  </div>

                  <div className="bg-white/5 rounded-2xl border border-white/10 p-8 text-center mb-8">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-2">Evaluation</h4>
                    
                    <div className={`text-4xl md:text-5xl font-extrabold tracking-wide mb-3 ${predictionData.prediction === 1 ? 'text-rose-400 drop-shadow-[0_0_15px_rgba(251,113,133,0.3)]' : 'text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]'}`}>
                      {predictionData.prediction === 1 ? "HIGH RISK" : "LOW RISK"}
                    </div>

                    <div className="text-zinc-300 text-lg">
                      Probability: <span className="font-semibold">{predictionData.probability}%</span>
                    </div>

                    {predictionData.prediction === 1 && (
                      <div className="mt-6 flex justify-center">
                        <button 
                          onClick={() => setView('detailed_check')}
                          className="px-6 py-3 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 rounded-xl flex items-center gap-2 font-medium tracking-wide transition-all"
                        >
                          <AlertTriangle className="w-5 h-5 text-rose-400" /> Check Advanced Risks
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Model information metrics */}
                  <div className="border border-white/10 bg-white/3 rounded-2xl p-6">
                    <h4 className="text-sm font-semibold tracking-wider text-zinc-300 mb-4 uppercase">Classifier Integrity metrics</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="glass p-4 rounded-xl text-center">
                        <div className="text-xl font-bold text-white">0.86</div>
                        <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mt-1">Accuracy</div>
                      </div>
                      <div className="glass p-4 rounded-xl text-center">
                        <div className="text-xl font-bold text-white">0.82</div>
                        <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mt-1">Precision</div>
                      </div>
                      <div className="glass p-4 rounded-xl text-center">
                        <div className="text-xl font-bold text-white">0.79</div>
                        <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mt-1">Recall</div>
                      </div>
                      <div className="glass p-4 rounded-xl text-center">
                        <div className="text-xl font-bold text-white">0.80</div>
                        <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mt-1">F1 Score</div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center pt-8">
                    <button 
                      onClick={() => setView('input')}
                      className="px-6 py-3 glass hover:bg-white/10 text-white rounded-xl inline-flex items-center gap-2 font-medium transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" /> Another Prediction
                    </button>
                  </div>
                </div>
              )}

              {/* VIEW: DATABASE RECORDS LOG */}
              {view === 'records' && (
                <div className="w-full max-w-6xl glass p-8 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-1">Assessment Archives</h2>
                      <p className="text-zinc-400 text-sm">Review previous diagnostic calculations stored in local SQLite db.</p>
                    </div>
                    <button 
                      onClick={() => setView('input')}
                      className="px-4 py-2.5 glass hover:bg-white/10 text-white rounded-xl inline-flex items-center gap-2 text-sm font-medium self-start transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back to Predictor
                    </button>
                  </div>

                  {loading ? (
                    <div className="flex flex-col items-center py-20">
                      <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4" />
                      <p className="text-zinc-400 text-sm">Querying archives...</p>
                    </div>
                  ) : records.length === 0 ? (
                    <div className="text-center py-20 border border-white/10 rounded-2xl bg-white/2">
                      <p className="text-zinc-400 text-sm">No diagnostic calculations found in system registry.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-zinc-400">
                            <th className="py-4 px-4">Date</th>
                            <th className="py-4 px-4 text-center">Prediction</th>
                            <th className="py-4 px-4 text-center">Probability</th>
                            <th className="py-4 px-4 text-center">Glucose</th>
                            <th className="py-4 px-4 text-center">Waist</th>
                            <th className="py-4 px-4 text-center">BP</th>
                            <th className="py-4 px-4 text-center">BMI</th>
                            <th className="py-4 px-4 text-center">Age</th>
                            <th className="py-4 px-4 text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-sm text-zinc-200">
                          {records.map((record) => {
                            // Extract features array
                            const featStr = record.features.replace('[', '').replace(']', '');
                            const feats = featStr.split(',').map(f => parseFloat(f.trim()));
                            // original feature list: glucose, bp, skin, insulin, bmi, waist, pedigree, age
                            // Note: verify mappings in records table
                            return (
                              <tr key={record.id} className="hover:bg-white/3 transition duration-150">
                                <td className="py-4 px-4 whitespace-nowrap text-zinc-400">{record.timestamp}</td>
                                <td className="py-4 px-4 text-center">
                                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${record.prediction === 1 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                                    {record.prediction === 1 ? "High Risk" : "Low Risk"}
                                  </span>
                                </td>
                                <td className="py-4 px-4 text-center font-medium">{record.probability}%</td>
                                <td className="py-4 px-4 text-center">{feats[0] ? feats[0].toFixed(1) : '-'}</td>
                                <td className="py-4 px-4 text-center">{feats[5] ? feats[5].toFixed(1) : '-'}</td>
                                <td className="py-4 px-4 text-center">{feats[1] ? feats[1].toFixed(1) : '-'}</td>
                                <td className="py-4 px-4 text-center">{feats[4] ? feats[4].toFixed(1) : '-'}</td>
                                <td className="py-4 px-4 text-center">{feats[7] ? Math.round(feats[7]) : '-'}</td>
                                <td className="py-4 px-4 text-center">
                                  <button 
                                    onClick={() => handleDeleteRecord(record.id)}
                                    className="p-2 text-rose-400/75 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* VIEW: DETAILED HEALTH CHECK FORM */}
              {view === 'detailed_check' && (
                <div className="w-full max-w-4xl glass p-8 md:p-12 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-1">Advanced Risk Screening</h2>
                      <p className="text-zinc-400 text-sm">Detailed evaluation covering specific cardiovascular, renal, ocular, and hepatic symptoms.</p>
                    </div>
                    <button 
                      onClick={() => setView('input')}
                      className="px-4 py-2.5 glass hover:bg-white/10 text-white rounded-xl inline-flex items-center gap-2 text-sm font-medium self-start transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" /> Predictor Home
                    </button>
                  </div>

                  <form onSubmit={handleDetailedPredictSubmit} className="space-y-8">
                    
                    {/* SECTION: Cardiovascular */}
                    <div className="border border-white/10 bg-white/2 rounded-2xl p-6 md:p-8">
                      <h3 className="text-lg font-semibold text-rose-300 mb-6 flex items-center gap-2.5 border-b border-white/5 pb-3">
                        <Heart className="w-5 h-5 text-rose-400" /> Cardiovascular Disease
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.chest_pain}
                              onChange={e => setDetailedFormData({...detailedFormData, chest_pain: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Chest pain or discomfort</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.shortness_breath}
                              onChange={e => setDetailedFormData({...detailedFormData, shortness_breath: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Shortness of breath</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.irregular_heartbeat}
                              onChange={e => setDetailedFormData({...detailedFormData, irregular_heartbeat: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Irregular heartbeat or palpitations</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.swelling_legs}
                              onChange={e => setDetailedFormData({...detailedFormData, swelling_legs: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Swelling in ankles/legs</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.fatigue}
                              onChange={e => setDetailedFormData({...detailedFormData, fatigue: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Easily fatigued on mild exertion</span>
                          </label>
                        </div>
                        <div className="space-y-4">
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-zinc-400 mb-1.5 uppercase">Blood Pressure (mmHg)</label>
                            <input 
                              type="number"
                              value={detailedFormData.cardio_blood_pressure}
                              onChange={e => setDetailedFormData({...detailedFormData, cardio_blood_pressure: e.target.value})}
                              className="glass rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-purple/50"
                              placeholder="e.g. 130"
                            />
                          </div>
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-zinc-400 mb-1.5 uppercase">Cholesterol Level (mg/dL)</label>
                            <input 
                              type="number"
                              value={detailedFormData.cholesterol}
                              onChange={e => setDetailedFormData({...detailedFormData, cholesterol: e.target.value})}
                              className="glass rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-purple/50"
                              placeholder="e.g. 210"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: Nephropathy */}
                    <div className="border border-white/10 bg-white/2 rounded-2xl p-6 md:p-8">
                      <h3 className="text-lg font-semibold text-indigo-300 mb-6 flex items-center gap-2.5 border-b border-white/5 pb-3">
                        <Filter className="w-5 h-5 text-indigo-400" /> Diabetic Nephropathy (Kidneys)
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.proteinuria}
                              onChange={e => setDetailedFormData({...detailedFormData, proteinuria: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Protein in urine (Proteinuria)</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.swelling_ankles}
                              onChange={e => setDetailedFormData({...detailedFormData, swelling_ankles: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Swelling in ankles/feet</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.fatigue_neph}
                              onChange={e => setDetailedFormData({...detailedFormData, fatigue_neph: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Persistent fatigue</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.nausea}
                              onChange={e => setDetailedFormData({...detailedFormData, nausea: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Nausea or loss of appetite</span>
                          </label>
                        </div>
                        <div className="space-y-4">
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-zinc-400 mb-1.5 uppercase">Creatinine Level (mg/dL)</label>
                            <input 
                              type="number"
                              step="0.1"
                              value={detailedFormData.creatinine_level}
                              onChange={e => setDetailedFormData({...detailedFormData, creatinine_level: e.target.value})}
                              className="glass rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-purple/50"
                              placeholder="e.g. 1.1"
                            />
                          </div>
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-zinc-400 mb-1.5 uppercase">Urine Output (mL/day)</label>
                            <input 
                              type="number"
                              value={detailedFormData.urine_output}
                              onChange={e => setDetailedFormData({...detailedFormData, urine_output: e.target.value})}
                              className="glass rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-purple/50"
                              placeholder="e.g. 1500"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: Retinopathy */}
                    <div className="border border-white/10 bg-white/2 rounded-2xl p-6 md:p-8">
                      <h3 className="text-lg font-semibold text-emerald-300 mb-6 flex items-center gap-2.5 border-b border-white/5 pb-3">
                        <Eye className="w-5 h-5 text-emerald-400" /> Diabetic Retinopathy (Eyes)
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.blurred_vision}
                              onChange={e => setDetailedFormData({...detailedFormData, blurred_vision: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Blurred or fluctuating vision</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.floaters}
                              onChange={e => setDetailedFormData({...detailedFormData, floaters: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Dark spots or strings (Floaters)</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.dark_spots}
                              onChange={e => setDetailedFormData({...detailedFormData, dark_spots: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Empty or dark areas in vision</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.vision_loss}
                              onChange={e => setDetailedFormData({...detailedFormData, vision_loss: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Partial or full vision loss</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.eye_pain}
                              onChange={e => setDetailedFormData({...detailedFormData, eye_pain: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Eye pressure or localized pain</span>
                          </label>
                        </div>
                        <div className="space-y-4">
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-zinc-400 mb-1.5 uppercase">Average Glucose Level (mg/dL)</label>
                            <input 
                              type="number"
                              value={detailedFormData.glucose_level}
                              onChange={e => setDetailedFormData({...detailedFormData, glucose_level: e.target.value})}
                              className="glass rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-purple/50"
                              placeholder="e.g. 140"
                            />
                          </div>
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-zinc-400 mb-1.5 uppercase">Diabetes Duration (years)</label>
                            <input 
                              type="number"
                              value={detailedFormData.duration_diabetes}
                              onChange={e => setDetailedFormData({...detailedFormData, duration_diabetes: e.target.value})}
                              className="glass rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-purple/50"
                              placeholder="e.g. 8"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: Neuropathy */}
                    <div className="border border-white/10 bg-white/2 rounded-2xl p-6 md:p-8">
                      <h3 className="text-lg font-semibold text-amber-300 mb-6 flex items-center gap-2.5 border-b border-white/5 pb-3">
                        <Brain className="w-5 h-5 text-amber-400" /> Peripheral Neuropathy (Nerves)
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.numbness}
                              onChange={e => setDetailedFormData({...detailedFormData, numbness: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Numbness or reduced ability to feel pain/temp</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.tingling}
                              onChange={e => setDetailedFormData({...detailedFormData, tingling: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Tingling or burning sensation in feet/hands</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.burning_pain}
                              onChange={e => setDetailedFormData({...detailedFormData, burning_pain: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Sharp, burning pain or cramps</span>
                          </label>
                        </div>
                        <div className="space-y-3">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.muscle_weakness}
                              onChange={e => setDetailedFormData({...detailedFormData, muscle_weakness: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Muscle weakness or loss of coordination</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.balance_problems}
                              onChange={e => setDetailedFormData({...detailedFormData, balance_problems: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Serious balance issues when standing/walking</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* SECTION: Liver */}
                    <div className="border border-white/10 bg-white/2 rounded-2xl p-6 md:p-8">
                      <h3 className="text-lg font-semibold text-cyan-300 mb-6 flex items-center gap-2.5 border-b border-white/5 pb-3">
                        <Droplets className="w-5 h-5 text-cyan-400" /> Fatty Liver Disease (NAFLD)
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.abdominal_pain}
                              onChange={e => setDetailedFormData({...detailedFormData, abdominal_pain: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Upper right abdominal pain or fullness</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.fatigue_liver}
                              onChange={e => setDetailedFormData({...detailedFormData, fatigue_liver: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Chronic exhaustion or tiredness</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.nausea_liver}
                              onChange={e => setDetailedFormData({...detailedFormData, nausea_liver: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Frequent nausea</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.jaundice}
                              onChange={e => setDetailedFormData({...detailedFormData, jaundice: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Yellowing of skin or eyes (Jaundice)</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={detailedFormData.swelling_abdomen}
                              onChange={e => setDetailedFormData({...detailedFormData, swelling_abdomen: e.target.checked})}
                              className="w-4.5 h-4.5 bg-white/5 rounded border-white/20 text-brand-pink focus:ring-brand-pink/30 focus:ring-offset-0"
                            />
                            <span className="text-sm text-zinc-300">Swelling in the abdomen (Ascites)</span>
                          </label>
                        </div>
                        <div className="space-y-4">
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-zinc-400 mb-1.5 uppercase">AST Level (U/L)</label>
                            <input 
                              type="number"
                              value={detailedFormData.ast_level}
                              onChange={e => setDetailedFormData({...detailedFormData, ast_level: e.target.value})}
                              className="glass rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-purple/50"
                              placeholder="e.g. 28"
                            />
                          </div>
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-zinc-400 mb-1.5 uppercase">ALT Level (U/L)</label>
                            <input 
                              type="number"
                              value={detailedFormData.alt_level}
                              onChange={e => setDetailedFormData({...detailedFormData, alt_level: e.target.value})}
                              className="glass rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-purple/50"
                              placeholder="e.g. 32"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-center pt-8">
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="glow-btn glass bg-gradient-to-r from-brand-purple/20 to-brand-pink/20 hover:from-brand-purple/30 hover:to-brand-pink/30 text-white font-semibold py-4.5 px-12 rounded-2xl shadow-2xl transition duration-300 inline-flex items-center gap-3 border border-white/10 uppercase tracking-widest text-xs"
                      >
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Run diagnostic analysis...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4.5 h-4.5" /> Submit Health Check
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </div>
              )}

              {/* VIEW: DETAILED HEALTH CHECK REPORT RESULTS */}
              {view === 'detailed_report' && detailedResults && (
                <div className="w-full max-w-5xl glass p-8 md:p-12 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  
                  {/* Warning Header */}
                  {Object.values(detailedResults).filter((val, i) => i % 2 === 0 && val === 1).length >= 2 && (
                    <div className="bg-rose-500/20 border border-rose-500/40 text-rose-300 p-6 rounded-2xl text-center mb-8 flex items-center justify-center gap-4">
                      <AlertTriangle className="w-8 h-8 text-rose-400 animate-pulse" />
                      <div className="text-left">
                        <h4 className="font-bold text-lg">Multiple High Risk Conditions Detected</h4>
                        <p className="text-sm opacity-90">Please consult a clinical practitioner or diabetes specialist immediately.</p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-1">Diagnostic Risk Assessment Report</h2>
                      <p className="text-zinc-400 text-sm">Calculated using individualized disease predictions from multiple Random Forest models.</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => window.print()}
                        className="px-4 py-2.5 glass hover:bg-white/10 text-white rounded-xl inline-flex items-center gap-2 text-sm font-medium transition"
                      >
                        <Printer className="w-4 h-4" /> Print
                      </button>
                      <button 
                        onClick={() => setView('input')}
                        className="px-4 py-2.5 glass hover:bg-white/10 text-white rounded-xl inline-flex items-center gap-2 text-sm font-medium transition"
                      >
                        <Home className="w-4 h-4" /> Home
                      </button>
                    </div>
                  </div>

                  {/* Condition Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    
                    {/* Cardio */}
                    <div className="glass p-6 rounded-2xl flex flex-col justify-between border-t-4 border-t-rose-500/80">
                      <div>
                        <h3 className="font-semibold text-zinc-300 flex items-center gap-2.5 mb-4">
                          <Heart className="w-5 h-5 text-rose-400" /> Cardio Risk
                        </h3>
                        <div className={`text-3xl font-extrabold mb-1 ${detailedResults.cardio_risk === 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {detailedResults.cardio_risk === 1 ? "HIGH RISK" : "LOW RISK"}
                        </div>
                      </div>
                      <div className="text-zinc-400 text-sm mt-4">
                        Probability: <span className="font-semibold text-white">{detailedResults.cardio_probability}%</span>
                      </div>
                    </div>

                    {/* Kidney */}
                    <div className="glass p-6 rounded-2xl flex flex-col justify-between border-t-4 border-t-indigo-500/80">
                      <div>
                        <h3 className="font-semibold text-zinc-300 flex items-center gap-2.5 mb-4">
                          <Filter className="w-5 h-5 text-indigo-400" /> Nephropathy Risk
                        </h3>
                        <div className={`text-3xl font-extrabold mb-1 ${detailedResults.nephropathy_risk === 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {detailedResults.nephropathy_risk === 1 ? "HIGH RISK" : "LOW RISK"}
                        </div>
                      </div>
                      <div className="text-zinc-400 text-sm mt-4">
                        Probability: <span className="font-semibold text-white">{detailedResults.nephropathy_probability}%</span>
                      </div>
                    </div>

                    {/* Eye */}
                    <div className="glass p-6 rounded-2xl flex flex-col justify-between border-t-4 border-t-emerald-500/80">
                      <div>
                        <h3 className="font-semibold text-zinc-300 flex items-center gap-2.5 mb-4">
                          <Eye className="w-5 h-5 text-emerald-400" /> Retinopathy Risk
                        </h3>
                        <div className={`text-3xl font-extrabold mb-1 ${detailedResults.retinopathy_risk === 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {detailedResults.retinopathy_risk === 1 ? "HIGH RISK" : "LOW RISK"}
                        </div>
                      </div>
                      <div className="text-zinc-400 text-sm mt-4">
                        Probability: <span className="font-semibold text-white">{detailedResults.retinopathy_probability}%</span>
                      </div>
                    </div>

                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Nerve */}
                    <div className="glass p-6 rounded-2xl flex flex-col justify-between border-t-4 border-t-amber-500/80">
                      <div>
                        <h3 className="font-semibold text-zinc-300 flex items-center gap-2.5 mb-4">
                          <Brain className="w-5 h-5 text-amber-400" /> Neuropathy Risk
                        </h3>
                        <div className={`text-3xl font-extrabold mb-1 ${detailedResults.neuropathy_risk === 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {detailedResults.neuropathy_risk === 1 ? "HIGH RISK" : "LOW RISK"}
                        </div>
                      </div>
                      <div className="text-zinc-400 text-sm mt-4">
                        Probability: <span className="font-semibold text-white">{detailedResults.neuropathy_probability}%</span>
                      </div>
                    </div>

                    {/* Liver */}
                    <div className="glass p-6 rounded-2xl flex flex-col justify-between border-t-4 border-t-cyan-500/80">
                      <div>
                        <h3 className="font-semibold text-zinc-300 flex items-center gap-2.5 mb-4">
                          <Droplets className="w-5 h-5 text-cyan-400" /> NAFLD (Liver) Risk
                        </h3>
                        <div className={`text-3xl font-extrabold mb-1 ${detailedResults.liver_risk === 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {detailedResults.liver_risk === 1 ? "HIGH RISK" : "LOW RISK"}
                        </div>
                      </div>
                      <div className="text-zinc-400 text-sm mt-4">
                        Probability: <span className="font-semibold text-white">{detailedResults.liver_probability}%</span>
                      </div>
                    </div>

                  </div>

                  <div className="text-center pt-10">
                    <button 
                      onClick={() => setView('detailed_check')}
                      className="px-6 py-3 glass hover:bg-white/10 text-white rounded-xl inline-flex items-center gap-2 font-medium transition"
                    >
                      <ArrowLeft className="w-4 h-4" /> Another Check
                    </button>
                  </div>

                </div>
              )}

            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* APP FOOTER — always visible, no background bar */}
      <footer className="relative z-40 w-full px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-white/60 pointer-events-auto">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveModal('contact')}
            className="hover:text-white flex items-center gap-1.5 transition"
          >
            <Phone className="w-3.5 h-3.5" /> Contact
          </button>
          <button
            onClick={() => setActiveModal('privacy')}
            className="hover:text-white flex items-center gap-1.5 transition"
          >
            <Info className="w-3.5 h-3.5" /> Privacy Policy
          </button>
        </div>
        <div>© 2026 Glucotect. All rights reserved.</div>
      </footer>

      {/* 3. RESPONSIVE GLASSMORPHIC MODALS */}
      <AnimatePresence>
        {activeModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
            onClick={() => setActiveModal(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg glass-modal p-8 rounded-3xl relative shadow-[0_0_80px_rgba(0,0,0,0.5)] border border-white/10"
              onClick={e => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setActiveModal(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center transition border border-white/10 text-white"
              >
                <X className="w-4 h-4" />
              </button>

              {activeModal === 'contact' ? (
                <>
                  <h3 className="text-xl font-bold mb-2">Get in Touch</h3>
                  <p className="text-zinc-400 text-sm mb-6">Reach out immediately via our instant support channels.</p>
                  
                  <div className="space-y-4">
                    {/* WhatsApp */}
                    <a 
                      href="https://wa.me/918310260713" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/20 rounded-2xl p-4 transition-all text-white no-underline group"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition">
                        <MessageSquare className="w-5.5 h-5.5 fill-white/10" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">WhatsApp Support</div>
                        <div className="text-xs text-[#25D366] font-medium mt-0.5">+91 8310260713</div>
                      </div>
                    </a>

                    {/* Email */}
                    <a 
                      href="mailto:prajwaltex@gmail.com" 
                      className="flex items-center gap-4 bg-[#EA4335]/10 hover:bg-[#EA4335]/20 border border-[#EA4335]/20 rounded-2xl p-4 transition-all text-white no-underline group"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#EA4335] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition">
                        <Mail className="w-5.5 h-5.5" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">Email Support</div>
                        <div className="text-xs text-[#EA4335] font-medium mt-0.5">prajwaltex@gmail.com</div>
                      </div>
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold mb-2">Privacy Policy</h3>
                  <p className="text-zinc-400 text-sm mb-6">Welcome to Diabetes Prediction System. Your clinical privacy is of ultimate priority to our engineering architecture.</p>
                  
                  <div className="max-h-[50vh] overflow-y-auto pr-2 space-y-4 text-xs leading-relaxed text-zinc-300 scrollbar-thin">
                    <p>
                      <strong>1. End-to-End Data Security:</strong> All medical metrics inputted for risk assessment are processed over industry-standard encrypted layers. No clinical parameters are sold or rented to third-party databases.
                    </p>
                    <p>
                      <strong>2. Authentication & Logging:</strong> Calculations saved inside the local archives database are stored inside a secured sandbox environment bound entirely to the host application scope.
                    </p>
                    <p>
                      <strong>3. Statistical Scope:</strong> The predictive models serve diagnostic prediction calculations solely for clinical assessment reference and should not override certified physician diagnostic consults.
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
