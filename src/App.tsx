/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Wind, 
  Play, 
  Clock, 
  Award, 
  ChevronRight,
  Lightbulb,
  ArrowLeft,
  Mail,
  Lock,
  Loader2,
  Shield,
  Plus,
  Trash2,
  Edit2,
  X,
  ExternalLink,
  Menu
} from "lucide-react";
import { supabase } from "@/src/lib/supabase";
import { User } from "@supabase/supabase-js";

// --- Types & Constants ---

type View = "landing" | "dashboard" | "auth" | "admin";
type RitualMode = "morning" | "afternoon";
type AuthMode = "signin" | "signup" | "forgot";

interface Video {
  id: string;
  youtube_id: string;
  title: string;
  description: string;
  day_number: number;
  category: RitualMode;
  created_at?: string;
}

const RITUAL_DATA_FALLBACK = {
  morning: {
    title: "Opening the Thoracic Spine",
    description: "A gentle flow designed to reverse the 'desk hunch' by expanding the chest and mobilizing the upper back. Perfect for starting your day with clarity.",
    benefits: ["Improved lung capacity", "Reduced neck tension", "Mental alertness"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Placeholder
    duration: "5:00",
  },
  afternoon: {
    title: "Lower Back Release",
    description: "Targeted decompression for the lumbar spine. This ritual focuses on pelvic alignment and hip mobility to counter long hours of sitting.",
    benefits: ["Sciatic relief", "Core stability", "Stress reduction"],
    videoUrl: "https://www.w3schools.com/html/movie.mp4", // Placeholder
    duration: "6:30",
  }
};

const TIPS = [
  "Keep your monitor at eye level to reduce cervical strain.",
  "Your feet should be flat on the floor for optimal pelvic alignment.",
  "Take a 'micro-break' every 20 minutes to look 20 feet away.",
  "Hydration is key for spinal disc health. Drink water regularly."
];

// --- Components ---

const FeatureCard = ({ title, description, icon: Icon, delay }: { title: string; description: string; icon: any; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-black/5 flex flex-col gap-4"
  >
    <div className="w-12 h-12 rounded-full bg-olive-secondary/10 flex items-center justify-center text-olive-secondary">
      <Icon size={24} />
    </div>
    <h3 className="font-serif text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
    <p className="text-charcoal-text/70 leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const AbstractIllustration = () => (
  <div className="relative w-full aspect-square max-w-md mx-auto">
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-64 h-64 bg-olive-secondary/20 rounded-[40px] rotate-12" 
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute w-48 h-48 bg-coral-accent/20 rounded-full -translate-x-10 translate-y-10" 
      />
      <div className="absolute w-32 h-32 bg-olive-secondary/40 rounded-2xl translate-x-12 -translate-y-8" />
      <div className="absolute w-16 h-16 bg-coral-accent/60 rounded-full -translate-x-16 -translate-y-16" />
      <div className="absolute w-full h-[1px] bg-charcoal-text/5 rotate-45" />
      <div className="absolute w-full h-[1px] bg-charcoal-text/5 -rotate-45" />
    </motion.div>
  </div>
);

// --- Auth View ---

const SECRET_CODE = "SANCTUARY";

const AuthView = ({ onAuthSuccess }: { onAuthSuccess: () => void }) => {
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (authMode === "signup") {
        if (inviteCode.toUpperCase() !== SECRET_CODE) {
          throw new Error("This sanctuary is currently private. Please check your invite code.");
        }
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: {
              is_authorized: true
            }
          }
        });
        if (error) throw error;
        setMessage("Check your email for the confirmation link.");
      } else if (authMode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onAuthSuccess();
      } else if (authMode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) throw error;
        setMessage("Password reset email sent.");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-sanctuary-bg">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center justify-center p-8 lg:p-24"
      >
        <div className="max-w-md w-full flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h1 className="font-serif text-fluid-h2 font-bold tracking-[-0.03em]">
              Enter the Sanctuary
            </h1>
            <p className="text-charcoal-text/60 font-sans">
              A private space for spinal restoration.
            </p>
          </div>

          <form onSubmit={handleAuth} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-charcoal-text/60 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-text/30" size={18} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#E8E5E0] rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-coral-accent/20 transition-all"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            {authMode !== "forgot" && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-charcoal-text/60 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-text/30" size={18} />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white border border-[#E8E5E0] rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-coral-accent/20 transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            )}

            {authMode === "signup" && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-charcoal-text/60 ml-1">Invite Code</label>
                <div className="relative">
                  <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-text/30" size={18} />
                  <input 
                    type="text" 
                    required
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value)}
                    className="w-full bg-white border border-[#E8E5E0] rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-coral-accent/20 transition-all"
                    placeholder="Enter your invite code"
                  />
                </div>
              </div>
            )}

            {error && <p className="text-coral-accent text-sm ml-1">{error}</p>}
            {message && <p className="text-olive-secondary text-sm ml-1">{message}</p>}

            <button 
              type="submit"
              disabled={loading}
              className="bg-coral-accent text-white py-4 rounded-[10px] font-bold transition-all hover:bg-coral-accent/90 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : (
                <>
                  {authMode === "signin" && "Sign In"}
                  {authMode === "signup" && "Create Account"}
                  {authMode === "forgot" && "Send Reset Link"}
                </>
              )}
            </button>
          </form>

          <div className="flex flex-col gap-4 text-center text-sm">
            {authMode === "signin" ? (
              <>
                <button onClick={() => setAuthMode("signup")} className="text-charcoal-text/60 hover:text-coral-accent transition-colors">
                  Don't have an account? <span className="font-bold text-charcoal-text">Sign Up</span>
                </button>
                <button onClick={() => setAuthMode("forgot")} className="text-charcoal-text/40 hover:text-charcoal-text transition-colors">
                  Forgot password?
                </button>
              </>
            ) : (
              <button onClick={() => setAuthMode("signin")} className="text-charcoal-text/60 hover:text-coral-accent transition-colors">
                Already have an account? <span className="font-bold text-charcoal-text">Sign In</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="hidden lg:flex bg-olive-secondary/10 items-center justify-center p-24 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-olive-secondary/5 blur-3xl rounded-full scale-150" />
        <div className="relative z-10 flex flex-col gap-8 items-center text-center">
          <div className="w-24 h-24 rounded-full bg-olive-secondary/20 flex items-center justify-center text-olive-secondary">
            <Wind size={48} />
          </div>
          <blockquote className="font-serif text-4xl leading-tight tracking-tight text-olive-secondary italic max-w-md">
            "The spine is the tree of life."
          </blockquote>
        </div>
      </motion.div>
    </div>
  );
};

// --- Admin View ---

const AdminDashboard = ({ onBack }: { onBack: () => void }) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    youtube_id: "",
    title: "",
    description: "",
    day_number: 1,
    category: "morning" as RitualMode
  });

  useEffect(() => {
    fetchVideos();
    
    const channel = supabase
      .channel('admin_videos')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'videos' }, () => {
        fetchVideos();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchVideos = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .order('day_number', { ascending: true });
    
    if (!error && data) {
      setVideos(data);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingVideo) {
        const { error } = await supabase
          .from('videos')
          .update(formData)
          .eq('id', editingVideo.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('videos')
          .insert([formData]);
        if (error) throw error;
      }
      setShowModal(false);
      setEditingVideo(null);
      setFormData({ youtube_id: "", title: "", description: "", day_number: 1, category: "morning" });
      fetchVideos();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this session?")) return;
    const { error } = await supabase.from('videos').delete().eq('id', id);
    if (error) alert(error.message);
    else fetchVideos();
  };

  const openEdit = (video: Video) => {
    setEditingVideo(video);
    setFormData({
      youtube_id: video.youtube_id,
      title: video.title,
      description: video.description,
      day_number: video.day_number,
      category: video.category
    });
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-sanctuary-bg p-4 md:p-12 pb-safe">
      <div className="max-w-6xl mx-auto flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-col gap-2">
            <button onClick={onBack} className="flex items-center gap-2 text-charcoal-text/40 hover:text-charcoal-text transition-colors text-sm font-medium">
              <ArrowLeft size={16} /> Back to Sanctuary
            </button>
            <h1 className="font-serif text-fluid-h2 font-bold tracking-tight">Sanctuary Management</h1>
          </div>
          <button 
            onClick={() => { setEditingVideo(null); setFormData({ youtube_id: "", title: "", description: "", day_number: 1, category: "morning" }); setShowModal(true); }}
            className="w-full md:w-auto bg-coral-accent text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-coral-accent/20 hover:scale-105 transition-transform min-h-[48px]"
          >
            <Plus size={20} /> Add New Session
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E5E0] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/5 text-[10px] uppercase tracking-widest font-bold text-charcoal-text/40">
                  <th className="px-6 py-4">Thumbnail</th>
                  <th className="px-6 py-4">Day</th>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5E0]">
                {loading && videos.length === 0 ? (
                  <tr><td colSpan={5} className="px-6 py-12 text-center text-charcoal-text/40">Loading sessions...</td></tr>
                ) : videos.length === 0 ? (
                  <tr><td colSpan={5} className="px-6 py-12 text-center text-charcoal-text/40">No sessions found. Add your first one above.</td></tr>
                ) : videos.map((video) => (
                  <tr key={video.id} className="hover:bg-black/[0.01] transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-24 aspect-video bg-charcoal-text rounded-lg overflow-hidden border border-black/5">
                        <img 
                          src={`https://img.youtube.com/vi/${video.youtube_id}/mqdefault.jpg`} 
                          alt={video.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-sm font-bold text-olive-secondary">#{video.day_number}</td>
                    <td className="px-6 py-4 font-medium">{video.title}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider ${
                        video.category === 'morning' ? 'bg-olive-secondary/10 text-olive-secondary' : 'bg-coral-accent/10 text-coral-accent'
                      }`}>
                        {video.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEdit(video)} className="p-2 text-olive-secondary hover:bg-olive-secondary/10 rounded-lg transition-colors">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => handleDelete(video.id)} className="p-2 text-coral-accent hover:bg-coral-accent/10 rounded-lg transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-6 md:p-8 border-b border-[#E8E5E0] flex justify-between items-center">
                <h2 className="font-serif text-xl md:text-2xl font-bold">{editingVideo ? 'Edit Session' : 'Add New Session'}</h2>
                <button onClick={() => setShowModal(false)} className="text-charcoal-text/40 hover:text-charcoal-text"><X size={24} /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 md:p-8 flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-charcoal-text/60 uppercase tracking-widest">YouTube Video ID</label>
                  <input 
                    required
                    value={formData.youtube_id}
                    onChange={(e) => setFormData({...formData, youtube_id: e.target.value})}
                    className="w-full bg-sanctuary-bg border border-[#E8E5E0] rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-coral-accent/20"
                    placeholder="e.g. dQw4w9WgXcQ"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-charcoal-text/60 uppercase tracking-widest">Title</label>
                  <input 
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full bg-sanctuary-bg border border-[#E8E5E0] rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-coral-accent/20"
                    placeholder="e.g. Opening the Thoracic Spine"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-charcoal-text/60 uppercase tracking-widest">Description</label>
                  <textarea 
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full bg-sanctuary-bg border border-[#E8E5E0] rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-coral-accent/20"
                    placeholder="Describe the benefits and movements..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-charcoal-text/60 uppercase tracking-widest">Day Number</label>
                    <input 
                      type="number"
                      required
                      value={formData.day_number}
                      onChange={(e) => setFormData({...formData, day_number: parseInt(e.target.value)})}
                      className="w-full bg-sanctuary-bg border border-[#E8E5E0] rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-coral-accent/20"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-charcoal-text/60 uppercase tracking-widest">Category</label>
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value as RitualMode})}
                      className="w-full bg-sanctuary-bg border border-[#E8E5E0] rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-coral-accent/20"
                    >
                      <option value="morning">Morning</option>
                      <option value="afternoon">Afternoon</option>
                    </select>
                  </div>
                </div>
                <button 
                  type="submit"
                  disabled={loading}
                  className="mt-4 bg-coral-accent text-white py-4 rounded-xl font-bold shadow-lg shadow-coral-accent/20 hover:bg-coral-accent/90 disabled:opacity-50"
                >
                  {loading ? 'Saving...' : editingVideo ? 'Update Session' : 'Create Session'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>("landing");
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<RitualMode>("morning");
  const [completedSessions, setCompletedSessions] = useState<number>(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tipIndex] = useState(() => Math.floor(Math.random() * TIPS.length));
  
  // Dynamic Ritual Data
  const [rituals, setRituals] = useState<Record<RitualMode, any>>(RITUAL_DATA_FALLBACK);

  useEffect(() => {
    // Check session
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        checkAdminStatus(currentUser);
        setView("dashboard");
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      
      if (currentUser) {
        checkAdminStatus(currentUser);
        setView("dashboard");
      } else if (event === "SIGNED_OUT") {
        setIsAdmin(false);
        setView("landing");
      }
    });

    const saved = localStorage.getItem("spineReset_sessions");
    if (saved) setCompletedSessions(parseInt(saved));

    // Real-time Ritual Sync
    fetchRituals();
    const channel = supabase
      .channel('public_rituals')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'videos' }, () => {
        fetchRituals();
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
      supabase.removeChannel(channel);
    };
  }, []);

  const checkAdminStatus = (user: User) => {
    const adminStatus = user.user_metadata?.is_admin === true;
    setIsAdmin(adminStatus);
  };

  const fetchRituals = async () => {
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .order('day_number', { ascending: true });
    
    if (!error && data && data.length > 0) {
      const morning = data.find(v => v.category === 'morning');
      const afternoon = data.find(v => v.category === 'afternoon');
      
      setRituals({
        morning: morning ? {
          title: morning.title,
          description: morning.description,
          benefits: ["Alignment", "Focus", "Mobility"],
          videoUrl: `https://www.youtube.com/embed/${morning.youtube_id}?autoplay=0&rel=0`,
          duration: "5:00",
          isYoutube: true
        } : RITUAL_DATA_FALLBACK.morning,
        afternoon: afternoon ? {
          title: afternoon.title,
          description: afternoon.description,
          benefits: ["Release", "Relief", "Decompression"],
          videoUrl: `https://www.youtube.com/embed/${afternoon.youtube_id}?autoplay=0&rel=0`,
          duration: "6:30",
          isYoutube: true
        } : RITUAL_DATA_FALLBACK.afternoon
      });
    }
  };

  // Protection logic: If view is dashboard but no user, force to auth
  useEffect(() => {
    if (!loading && view === "dashboard" && !user) {
      setView("auth");
    }
    if (!loading && view === "admin" && !isAdmin) {
      setView("landing");
    }
  }, [view, user, loading, isAdmin]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleComplete = () => {
    const newCount = completedSessions + 1;
    setCompletedSessions(newCount);
    localStorage.setItem("spineReset_sessions", newCount.toString());
    setShowSuccess(true);
  };

  const currentRitual = rituals[mode];

  if (loading) {
    return (
      <div className="min-h-screen bg-sanctuary-bg flex items-center justify-center">
        <Loader2 className="animate-spin text-coral-accent" size={48} />
      </div>
    );
  }

  if (view === "admin" && isAdmin) {
    return <AdminDashboard onBack={() => setView("dashboard")} />;
  }

  if (view === "auth") {
    return <AuthView onAuthSuccess={() => setView("dashboard")} />;
  }

  if (view === "dashboard" && user) {
    return (
      <div className="min-h-screen bg-sanctuary-bg selection:bg-coral-accent/20 font-sans pb-safe">
        {/* Dashboard Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-sanctuary-bg/80 backdrop-blur-md border-b border-black/5">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div 
              className="font-serif text-2xl font-bold tracking-[-0.03em] cursor-pointer flex items-center gap-2"
              onClick={() => setView("landing")}
            >
              SpineReset
            </div>

            {/* Ritual Switcher - Desktop */}
            <div className="hidden md:flex bg-black/5 p-1 rounded-full">
              <button
                onClick={() => setMode("morning")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all min-h-[48px] ${
                  mode === "morning" 
                    ? "bg-olive-secondary text-white shadow-sm" 
                    : "text-charcoal-text/60 hover:text-charcoal-text"
                }`}
              >
                Morning Alignment
              </button>
              <button
                onClick={() => setMode("afternoon")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all min-h-[48px] ${
                  mode === "afternoon" 
                    ? "bg-olive-secondary text-white shadow-sm" 
                    : "text-charcoal-text/60 hover:text-charcoal-text"
                }`}
              >
                Afternoon Release
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-charcoal-text/60 hover:text-charcoal-text transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className="hidden md:flex items-center gap-6">
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-widest text-charcoal-text/40 font-bold">Progress</span>
                <span className="font-serif text-lg font-bold">{completedSessions} Sessions</span>
              </div>
              <button 
                onClick={handleLogout}
                className="text-xs font-bold uppercase tracking-widest text-charcoal-text/40 hover:text-coral-accent transition-colors"
              >
                Logout
              </button>
              <div className="w-10 h-10 rounded-full bg-coral-accent/10 flex items-center justify-center text-coral-accent">
                <Award size={20} />
              </div>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-white border-b border-black/5 overflow-hidden"
              >
                <div className="p-6 flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-widest text-charcoal-text/40 font-bold">Rituals</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => { setMode("morning"); setMobileMenuOpen(false); }}
                        className={`py-3 rounded-xl text-sm font-bold transition-all min-h-[48px] ${
                          mode === "morning" ? "bg-olive-secondary text-white" : "bg-black/5 text-charcoal-text/60"
                        }`}
                      >
                        Morning
                      </button>
                      <button
                        onClick={() => { setMode("afternoon"); setMobileMenuOpen(false); }}
                        className={`py-3 rounded-xl text-sm font-bold transition-all min-h-[48px] ${
                          mode === "afternoon" ? "bg-olive-secondary text-white" : "bg-black/5 text-charcoal-text/60"
                        }`}
                      >
                        Afternoon
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-black/5">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-widest text-charcoal-text/40 font-bold">Progress</span>
                      <span className="font-serif text-lg font-bold">{completedSessions} Sessions</span>
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="bg-coral-accent/10 text-coral-accent px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main className="pt-28 md:pt-32 pb-20 px-4 md:px-24 max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8 md:gap-12 items-start">
            {/* Video Experience */}
            <AnimatePresence mode="wait">
              <motion.div
                key={mode + (currentRitual.title)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex flex-col gap-6 md:gap-8"
              >
                <div className="bg-white p-4 md:p-7 rounded-[24px] md:rounded-[28px] shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-black/5">
                  <div className="aspect-video bg-charcoal-text rounded-xl md:rounded-2xl overflow-hidden relative group -mx-4 md:mx-0">
                    {currentRitual.isYoutube ? (
                      <iframe 
                        src={currentRitual.videoUrl}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <video 
                        src={currentRitual.videoUrl} 
                        className="w-full h-full object-cover"
                        controls
                      />
                    )}
                    {!currentRitual.isYoutube && (
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors pointer-events-none flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                          <Play fill="currentColor" size={24} />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 md:mt-8 flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <h2 className="font-serif text-fluid-h2 font-bold tracking-[-0.03em]">
                        {currentRitual.title}
                      </h2>
                      <div className="flex items-center gap-2 text-charcoal-text/40 font-medium text-sm">
                        <Clock size={16} />
                        {currentRitual.duration}
                      </div>
                    </div>
                    <p className="text-base md:text-lg text-charcoal-text/70 leading-relaxed max-w-2xl">
                      {currentRitual.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mt-2">
                      {currentRitual.benefits.map((benefit: string, i: number) => (
                        <span key={i} className="px-3 py-1 bg-olive-secondary/5 text-olive-secondary rounded-full text-xs font-medium flex items-center gap-1.5">
                          <CheckCircle2 size={12} />
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleComplete}
                  className="bg-coral-accent text-white py-4 md:py-5 rounded-2xl font-bold text-lg md:text-xl shadow-xl shadow-coral-accent/20 flex items-center justify-center gap-3 min-h-[56px]"
                >
                  Session Complete
                  <ChevronRight size={24} />
                </motion.button>
              </motion.div>
            </AnimatePresence>

            {/* Sidebar - Asymmetric Feel */}
            <div className="flex flex-col gap-8">
              {/* Tip of the Day */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white p-8 rounded-2xl border border-black/5 shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center gap-2 text-coral-accent">
                  <Lightbulb size={20} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Tip of the Day</span>
                </div>
                <p className="font-serif text-xl leading-snug italic">
                  "{TIPS[tipIndex]}"
                </p>
              </motion.div>

              {/* Session Insights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-olive-secondary/5 p-8 rounded-2xl border border-olive-secondary/10 flex flex-col gap-6"
              >
                <h4 className="font-serif text-xl font-bold">Session Insights</h4>
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-charcoal-text/60">Weekly Goal</span>
                    <span className="text-sm font-bold">4/7 Sessions</span>
                  </div>
                  <div className="w-full h-1.5 bg-black/5 rounded-full overflow-hidden">
                    <div className="w-[57%] h-full bg-olive-secondary rounded-full" />
                  </div>
                  <p className="text-xs text-charcoal-text/40 leading-relaxed">
                    You're most active between 9 AM and 11 AM. Morning rituals seem to be your strength.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </main>

        {/* Success Overlay */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-sanctuary-bg/95 flex items-center justify-center p-6"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="max-w-md w-full text-center flex flex-col gap-8 items-center"
              >
                <div className="w-24 h-24 rounded-full bg-coral-accent/10 flex items-center justify-center text-coral-accent">
                  <CheckCircle2 size={48} />
                </div>
                <div className="flex flex-col gap-4">
                  <h2 className="font-serif text-4xl font-bold tracking-[-0.03em]">
                    Your alignment is restored.
                  </h2>
                  <p className="text-lg text-charcoal-text/70">
                    Enjoy the rest of your day with newfound focus and ease.
                  </p>
                </div>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="bg-charcoal-text text-white px-10 py-4 rounded-full font-bold transition-transform hover:scale-105"
                >
                  Continue
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // --- Landing View ---
  return (
    <div className="min-h-screen bg-sanctuary-bg selection:bg-coral-accent/20">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-sanctuary-bg/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-serif text-2xl font-bold tracking-[-0.03em]"
          >
            SpineReset
          </motion.div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setView(user ? "dashboard" : "auth")}
            className="bg-olive-secondary text-white px-6 py-2.5 rounded-full font-medium text-sm transition-colors hover:bg-olive-secondary/90"
          >
            {user ? "Enter Sanctuary" : "Get Started"}
          </motion.button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 md:pt-56 md:pb-32 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex flex-col gap-6 md:gap-8"
            >
              <h1 className="font-serif text-fluid-h1 font-bold leading-[1.1] tracking-[-0.03em]">
                Reclaim your posture. <br />
                <span className="text-coral-accent italic">Restore your focus.</span>
              </h1>
              <p className="text-lg md:text-xl text-charcoal-text/80 max-w-lg leading-relaxed">
                Transform your workday with 5-minute desk rituals designed to align your spine and clear your mind.
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setView(user ? "dashboard" : "auth")}
                  className="bg-coral-accent text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-coral-accent/20 flex items-center gap-2 group"
                >
                  {user ? "Go to Dashboard" : "Get Started"}
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="hidden md:block"
            >
              <AbstractIllustration />
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 md:py-32 bg-white/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                title="Morning Alignment"
                description="Start your day with gentle mobility flows that wake up your spine and prepare your body for focus."
                icon={Sparkles}
                delay={0.1}
              />
              <FeatureCard 
                title="Afternoon Release"
                description="Combat the midday slump with targeted stretches that release tension in your neck, shoulders, and lower back."
                icon={Wind}
                delay={0.2}
              />
              <FeatureCard 
                title="Consistency Tracking"
                description="Build lasting habits with intuitive progress insights that celebrate your commitment to well-being."
                icon={CheckCircle2}
                delay={0.3}
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-32 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-3xl mx-auto flex flex-col gap-6 md:gap-8 items-center"
          >
            <h2 className="font-serif text-fluid-h2 font-bold tracking-[-0.03em]">
              Ready to feel the difference?
            </h2>
            <p className="text-base md:text-lg text-charcoal-text/70">
              Join thousands of professionals who have found their sanctuary at the desk.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setView(user ? "dashboard" : "auth")}
              className="w-full md:w-auto bg-coral-accent text-white px-12 py-5 rounded-full font-bold text-lg md:text-xl shadow-xl shadow-coral-accent/20 min-h-[56px]"
            >
              {user ? "Go to Dashboard" : "Get Started"}
            </motion.button>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-xl font-bold opacity-50">SpineReset</div>
          <div className="text-sm text-charcoal-text/40">
            © {new Date().getFullYear()} SpineReset Sanctuary. All rights reserved.
          </div>
          <div className="flex gap-8 text-sm font-medium text-charcoal-text/60 items-center">
            <a href="#" className="hover:text-coral-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-coral-accent transition-colors">Terms</a>
            <a href="#" className="hover:text-coral-accent transition-colors">Contact</a>
            {isAdmin && (
              <button 
                onClick={() => setView("admin")}
                className="flex items-center gap-1.5 text-coral-accent font-bold hover:scale-105 transition-transform"
              >
                <Shield size={14} /> Admin
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
