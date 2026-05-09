import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Zap, MapPin, Users, History, Loader2, AlertCircle, TrendingUp } from 'lucide-react';
import { predictMatch, PredictionInput, MatchPrediction } from './services/ai';

const TEAMS = [
  "Mumbai Indians", "Chennai Super Kings", "Royal Challengers Bangalore", 
  "Kolkata Knight Riders", "Delhi Capitals", "Sunrisers Hyderabad", 
  "Punjab Kings", "Lucknow Super Giants", "Gujarat Titans"
];

const VENUES = [
  "Sawai Mansingh Stadium, Jaipur", "Wankhede Stadium, Mumbai", 
  "M. Chinnaswamy Stadium, Bengaluru", "M. A. Chidambaram Stadium, Chennai",
  "Eden Gardens, Kolkata", "Arun Jaitley Stadium, Delhi",
  "Narendra Modi Stadium, Ahmedabad", "Ekana Cricket Stadium, Lucknow"
];

export default function App() {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<MatchPrediction | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<PredictionInput>({
    opponent: TEAMS[0],
    venue: VENUES[0],
    recentFormRR: "W W L W W",
    recentFormOpponent: "L W L L W",
    tossResult: "",
    isVaibhavInXI: true
  });

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await predictMatch(formData);
      setPrediction(result);
    } catch (err) {
      console.error(err);
      setError("Failed to generate prediction. Check your API key or connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-sans bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-white/10 bg-rr-blue py-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rr-pink/20 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rr-pink rounded-lg shadow-lg shadow-rr-pink/20">
              <Trophy className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">RR Match Predictor</h1>
              <p className="text-xs text-blue-200 uppercase tracking-widest font-medium">Halla Bol Analytics</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar Form */}
          <section className="lg:col-span-4">
            <div id="input-card" className="bg-slate-900 border border-white/10 rounded-2xl p-6 sticky top-8">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-white">
                <Zap className="text-rr-pink w-5 h-5" />
                Match Parameters
              </h2>
              
              <form onSubmit={handlePredict} className="space-y-5 text-sm">
                <div>
                  <label className="block text-slate-400 mb-2 font-medium">Opponent Team</label>
                  <select 
                    value={formData.opponent}
                    onChange={(e) => setFormData({...formData, opponent: e.target.value})}
                    className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rr-pink transition-all text-white"
                  >
                    {TEAMS.map(team => <option key={team} value={team}>{team}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-2 font-medium">Match Venue</label>
                  <select 
                    value={formData.venue}
                    onChange={(e) => setFormData({...formData, venue: e.target.value})}
                    className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rr-pink transition-all text-white"
                  >
                    {VENUES.map(venue => <option key={venue} value={venue}>{venue}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 mb-2 font-medium">RR Form</label>
                    <input 
                      type="text"
                      value={formData.recentFormRR}
                      onChange={(e) => setFormData({...formData, recentFormRR: e.target.value})}
                      placeholder="W W L..."
                      className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rr-pink transition-all text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-2 font-medium">Opponent Form</label>
                    <input 
                      type="text"
                      value={formData.recentFormOpponent}
                      onChange={(e) => setFormData({...formData, recentFormOpponent: e.target.value})}
                      placeholder="L L W..."
                      className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rr-pink transition-all text-white"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <Users className="text-rr-pink w-5 h-5" />
                    <div>
                      <p className="font-semibold text-white leading-none mb-1">Vaibhav Suryavanshi</p>
                      <p className="text-[10px] text-slate-400 uppercase">Powerplay Factor</p>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, isVaibhavInXI: !formData.isVaibhavInXI})}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${formData.isVaibhavInXI ? 'bg-rr-pink' : 'bg-slate-700'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${formData.isVaibhavInXI ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>

                <button 
                  disabled={loading}
                  className="w-full bg-rr-pink hover:bg-rr-pink/90 disabled:opacity-50 text-white font-bold py-4 rounded-xl shadow-lg shadow-rr-pink/20 transition-all flex items-center justify-center gap-2 group"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Predict Outcome
                      <TrendingUp className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </section>

          {/* Results Area */}
          <section className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 flex items-center gap-3 mb-6"
                >
                  <AlertCircle className="w-5 h-5" />
                  <p className="text-sm font-medium">{error}</p>
                </motion.div>
              )}

              {prediction ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6"
                >
                  {/* Probability Hero */}
                  <div className="bg-gradient-to-br from-rr-blue to-slate-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none">
                      <Trophy size={160} />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                      <div className="relative w-48 h-48 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50" cy="50" r="44"
                            fill="transparent"
                            stroke="rgba(255,255,255,0.05)"
                            strokeWidth="8"
                          />
                          <motion.circle
                            initial={{ strokeDashoffset: 276 }}
                            animate={{ strokeDashoffset: 276 - (276 * (prediction.winProbability / 100)) }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            cx="50" cy="50" r="44"
                            fill="transparent"
                            stroke="url(#gradient)"
                            strokeWidth="8"
                            strokeDasharray="276"
                            strokeLinecap="round"
                          />
                          <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#10357f" />
                              <stop offset="100%" stopColor="#eb1c8c" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                          <span className="text-5xl font-black text-white">{prediction.winProbability}%</span>
                          <span className="text-[10px] text-blue-200 uppercase tracking-widest font-bold">RR Win Prob</span>
                        </div>
                      </div>

                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-2">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            prediction.confidence === 'High' ? 'bg-emerald-500/20 text-emerald-400' :
                            prediction.confidence === 'Medium' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-red-500/20 text-red-500'
                          }`}>
                            {prediction.confidence} Confidence
                          </span>
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold leading-tight text-white">
                          {prediction.summary}
                        </h3>
                        <div className="flex items-center gap-6 text-slate-400">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span className="text-xs">{formData.venue.split(',')[0]}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <History className="w-4 h-4" />
                            <span className="text-xs">Head-to-Head Insight</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Rationale Grid */}
                  <div className="grid md:grid-cols-3 gap-4">
                    {prediction.rationale.map((point, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * i }}
                        className="bg-slate-900/50 border border-white/10 p-5 rounded-2xl flex gap-4"
                      >
                        <div className="h-8 w-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center shrink-0 text-rr-pink font-bold text-sm">
                          {i + 1}
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed font-medium">{point}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div key="empty" className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-white/5 rounded-3xl">
                  <div className="p-6 bg-slate-900 rounded-full mb-6 relative">
                    <Trophy className="w-12 h-12 text-slate-700" />
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute inset-0 bg-rr-pink/10 blur-xl rounded-full"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Royal Analysis Pending</h3>
                  <p className="text-slate-500 max-w-sm text-sm">
                    Enter the match details on the left and our AI analyst will calculate the royal probabilities.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="mt-12 py-8 border-t border-white/5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 uppercase tracking-widest font-semibold">
          <p>© 2026 RR Match Predictor. Halla Bol!</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <AlertCircle className="w-3 h-3 text-rr-pink" />
              Probabilistic Model
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-rr-pink" />
              Powered by Gemini 3.1 Pro
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
