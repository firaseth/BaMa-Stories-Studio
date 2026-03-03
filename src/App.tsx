import React, { useState } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  Layout, 
  User, 
  Image as ImageIcon, 
  Music, 
  Send, 
  Loader2, 
  ChevronRight,
  Youtube,
  Search,
  Plus,
  History,
  Settings,
  Heart,
  Star,
  Cloud
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateEpisode } from './services/geminiService';
import { Episode } from './types';

const BaMaStoriesStudio = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [activeTab, setActiveTab] = useState<'script' | 'storyboard' | 'characters' | 'production'>('script');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateEpisode(prompt);
      setEpisode(result);
    } catch (error) {
      console.error("Failed to generate episode:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#4A4A40] font-serif selection:bg-[#E6E6D4]">
      {/* Navigation */}
      <nav className="border-b border-[#E6E6D4] bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#5A5A40] rounded-full flex items-center justify-center">
              <Cloud className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#2D2D24]">BaMa Stories <span className="font-light italic">Studio</span></span>
          </div>
          <div className="flex items-center gap-6 text-sm font-sans font-medium">
            <button className="hover:text-[#2D2D24] transition-colors">Library</button>
            <button className="hover:text-[#2D2D24] transition-colors">Templates</button>
            <button className="bg-[#5A5A40] text-white px-4 py-2 rounded-full hover:bg-[#4A4A30] transition-all flex items-center gap-2">
              <Plus size={16} /> New Episode
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        {!episode && !isGenerating && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto text-center space-y-8 py-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5F5F0] rounded-full text-[#5A5A40] text-sm font-sans font-semibold border border-[#E6E6D4]">
              <Sparkles size={14} />
              <span>AI-Powered Production Suite</span>
            </div>
            <h1 className="text-6xl font-medium text-[#2D2D24] leading-tight">
              Create stories that <span className="italic font-light">inspire</span> little hearts.
            </h1>
            <p className="text-lg text-[#6B6B5E] font-sans leading-relaxed">
              Generate production-ready scripts, storyboards, and character designs for your next BaMa Stories episode in seconds.
            </p>
            
            <div className="relative group">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your story idea (e.g., 'A little elephant who learns to share his favorite toy')"
                className="w-full h-32 p-6 bg-white border-2 border-[#E6E6D4] rounded-3xl font-sans text-lg focus:outline-none focus:border-[#5A5A40] transition-all resize-none shadow-sm group-hover:shadow-md"
              />
              <button
                onClick={handleGenerate}
                disabled={!prompt.trim()}
                className="absolute bottom-4 right-4 bg-[#5A5A40] text-white px-6 py-3 rounded-2xl font-sans font-semibold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
              >
                <Send size={18} />
                Generate Episode
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-4">
              {['Friendship', 'Brave Kids', 'Animal Adventures', 'Bedtime Stories'].map(tag => (
                <button 
                  key={tag}
                  onClick={() => setPrompt(`A story about ${tag.toLowerCase()}`)}
                  className="px-4 py-2 bg-white border border-[#E6E6D4] rounded-full text-sm font-sans hover:bg-[#F5F5F0] transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {isGenerating && (
          <div className="max-w-2xl mx-auto text-center py-40 space-y-6">
            <div className="relative w-24 h-24 mx-auto">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-[#E6E6D4] border-t-[#5A5A40] rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#5A5A40] animate-spin" />
              </div>
            </div>
            <h2 className="text-2xl font-medium text-[#2D2D24]">Crafting your story...</h2>
            <p className="text-[#6B6B5E] font-sans italic">"Every great story starts with a single spark of imagination."</p>
          </div>
        )}

        {/* Episode Content */}
        {episode && !isGenerating && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E6E6D4] pb-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#5A5A40] font-sans text-sm font-semibold uppercase tracking-widest">
                  <Star size={14} fill="currentColor" />
                  <span>Production Plan</span>
                </div>
                <h1 className="text-5xl font-medium text-[#2D2D24] leading-tight">{episode.title}</h1>
                <div className="flex items-center gap-4 text-sm font-sans text-[#6B6B5E]">
                  <span className="flex items-center gap-1"><History size={14} /> 4-8 Minutes</span>
                  <span className="flex items-center gap-1"><User size={14} /> Ages {episode.description.ageRange}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="px-6 py-3 bg-white border border-[#E6E6D4] rounded-2xl font-sans font-semibold hover:bg-[#F5F5F0] transition-all">
                  Export PDF
                </button>
                <button className="px-6 py-3 bg-[#5A5A40] text-white rounded-2xl font-sans font-semibold hover:bg-[#4A4A30] transition-all flex items-center gap-2">
                  <Youtube size={18} /> Publish to Channel
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-8 border-b border-[#E6E6D4] font-sans text-sm font-semibold overflow-x-auto pb-px">
              {[
                { id: 'script', label: 'Script', icon: BookOpen },
                { id: 'storyboard', label: 'Storyboard', icon: Layout },
                { id: 'characters', label: 'Characters', icon: User },
                { id: 'production', label: 'Production Details', icon: Settings },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 pb-4 border-b-2 transition-all whitespace-nowrap ${
                    activeTab === tab.id 
                      ? 'border-[#5A5A40] text-[#2D2D24]' 
                      : 'border-transparent text-[#6B6B5E] hover:text-[#2D2D24]'
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[600px]">
              <AnimatePresence mode="wait">
                {activeTab === 'script' && (
                  <motion.div
                    key="script"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-12"
                  >
                    <div className="lg:col-span-2 space-y-10">
                      {Object.entries(episode.script).map(([section, text]) => (
                        <div key={section} className="space-y-4">
                          <h3 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#5A5A40] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full" />
                            {section.replace(/([A-Z])/g, ' $1')}
                          </h3>
                          <p className="text-xl leading-relaxed text-[#4A4A40] font-serif italic">
                            {text}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-8">
                      <div className="bg-[#F5F5F0] p-8 rounded-[32px] border border-[#E6E6D4] space-y-6">
                        <h3 className="font-sans font-bold text-sm uppercase tracking-widest text-[#5A5A40]">SEO & Metadata</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="text-xs font-sans font-bold text-[#8E8E7A] uppercase">YouTube Description</label>
                            <p className="text-sm font-sans text-[#4A4A40] mt-1 line-clamp-4">{episode.description.overview}</p>
                          </div>
                          <div>
                            <label className="text-xs font-sans font-bold text-[#8E8E7A] uppercase">Moral Lesson</label>
                            <p className="text-sm font-sans text-[#4A4A40] mt-1">{episode.description.moral}</p>
                          </div>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {episode.description.hashtags.map(tag => (
                              <span key={tag} className="text-xs font-sans font-medium text-[#5A5A40]">#{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'storyboard' && (
                  <motion.div
                    key="storyboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  >
                    {episode.storyboard.map((scene) => (
                      <div key={scene.sceneNumber} className="group cursor-pointer">
                        <div className="aspect-video bg-[#F5F5F0] rounded-3xl border border-[#E6E6D4] overflow-hidden relative mb-4 group-hover:border-[#5A5A40] transition-all">
                          <div className="absolute inset-0 flex items-center justify-center text-[#8E8E7A]">
                            <ImageIcon size={48} strokeWidth={1} />
                          </div>
                          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-sans font-bold text-[#5A5A40]">
                            Scene {scene.sceneNumber}
                          </div>
                          <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs font-sans font-bold text-white">
                            {scene.durationSeconds}s
                          </div>
                        </div>
                        <div className="space-y-2 px-2">
                          <p className="text-sm font-sans font-bold text-[#2D2D24] line-clamp-1">{scene.backgroundDescription}</p>
                          <p className="text-xs font-sans text-[#6B6B5E] line-clamp-2 italic">"{scene.narration}"</p>
                          <div className="flex gap-2 pt-1">
                            <span className="text-[10px] font-sans font-bold uppercase tracking-tighter bg-[#F5F5F0] px-2 py-0.5 rounded text-[#8E8E7A]">{scene.cameraFraming}</span>
                            <span className="text-[10px] font-sans font-bold uppercase tracking-tighter bg-[#F5F5F0] px-2 py-0.5 rounded text-[#8E8E7A]">{scene.animationMovement}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'characters' && (
                  <motion.div
                    key="characters"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12"
                  >
                    {episode.characterDesignSheet.map((char) => (
                      <div key={char.name} className="bg-white border border-[#E6E6D4] rounded-[40px] p-10 flex flex-col md:flex-row gap-10 shadow-sm">
                        <div className="w-full md:w-48 aspect-square bg-[#F5F5F0] rounded-[32px] flex items-center justify-center text-[#8E8E7A]">
                          <User size={64} strokeWidth={1} />
                        </div>
                        <div className="flex-1 space-y-6">
                          <div>
                            <h3 className="text-3xl font-medium text-[#2D2D24]">{char.name}</h3>
                            <p className="text-sm font-sans text-[#6B6B5E]">{char.age} • {char.personalityTraits.join(', ')}</p>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <label className="text-[10px] font-sans font-bold text-[#8E8E7A] uppercase tracking-widest">Description</label>
                              <p className="text-sm font-sans text-[#4A4A40] mt-1">{char.physicalDescription}</p>
                            </div>
                            <div>
                              <label className="text-[10px] font-sans font-bold text-[#8E8E7A] uppercase tracking-widest">Color Palette</label>
                              <div className="flex gap-2 mt-2">
                                {char.colorPalette.map(color => (
                                  <div key={color} className="w-6 h-6 rounded-full border border-black/5" style={{ backgroundColor: color }} title={color} />
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'production' && (
                  <motion.div
                    key="production"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12"
                  >
                    {/* Thumbnail */}
                    <div className="space-y-6">
                      <h3 className="text-xl font-medium text-[#2D2D24] flex items-center gap-2">
                        <ImageIcon className="text-[#5A5A40]" size={20} />
                        Thumbnail Concept
                      </h3>
                      <div className="aspect-video bg-[#F5F5F0] rounded-[32px] border-2 border-dashed border-[#E6E6D4] flex flex-col items-center justify-center p-8 text-center space-y-4">
                        <div className="text-sm font-sans font-bold text-[#5A5A40] uppercase tracking-widest">Visual Focal Point</div>
                        <p className="text-lg font-serif italic text-[#4A4A40]">{episode.thumbnailConcept.visualFocalPoint}</p>
                        <div className="bg-[#5A5A40] text-white px-6 py-2 rounded-lg font-sans font-black text-xl uppercase italic">
                          {episode.thumbnailConcept.textOverlay}
                        </div>
                        <p className="text-xs font-sans text-[#6B6B5E] max-w-xs">
                          Background: {episode.thumbnailConcept.backgroundConcept}
                        </p>
                      </div>
                    </div>

                    {/* Sound Design */}
                    <div className="space-y-6">
                      <h3 className="text-xl font-medium text-[#2D2D24] flex items-center gap-2">
                        <Music className="text-[#5A5A40]" size={20} />
                        Sound Design Plan
                      </h3>
                      <div className="bg-white border border-[#E6E6D4] rounded-[32px] p-8 space-y-6">
                        <div>
                          <label className="text-[10px] font-sans font-bold text-[#8E8E7A] uppercase tracking-widest">Music Mood</label>
                          <p className="text-lg font-serif italic text-[#4A4A40] mt-1">{episode.soundDesignPlan.backgroundMusicMood}</p>
                        </div>
                        <div>
                          <label className="text-[10px] font-sans font-bold text-[#8E8E7A] uppercase tracking-widest">Sound Effects</label>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {episode.soundDesignPlan.soundEffects.map(fx => (
                              <span key={fx} className="px-3 py-1 bg-[#F5F5F0] rounded-full text-xs font-sans text-[#5A5A40]">{fx}</span>
                            ))}
                          </div>
                        </div>
                        <div className="pt-4 border-t border-[#F5F5F0]">
                          <div className="flex items-center justify-between text-xs font-sans font-bold text-[#8E8E7A] uppercase">
                            <span>Audio Normalization</span>
                            <span className="text-[#5A5A40]">{episode.soundDesignPlan.audioNormalization}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E6E6D4] py-12 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <div className="w-6 h-6 bg-[#5A5A40] rounded-full flex items-center justify-center">
              <Cloud className="text-white w-3 h-3" />
            </div>
            <span className="text-sm font-bold tracking-tight text-[#2D2D24]">BaMa Stories Studio</span>
          </div>
          <div className="flex gap-8 text-xs font-sans font-bold text-[#8E8E7A] uppercase tracking-widest">
            <a href="#" className="hover:text-[#5A5A40] transition-colors">Safety Guidelines</a>
            <a href="#" className="hover:text-[#5A5A40] transition-colors">Production Rules</a>
            <a href="#" className="hover:text-[#5A5A40] transition-colors">SEO Guide</a>
          </div>
          <p className="text-xs font-sans text-[#8E8E7A]">© 2026 BaMa Stories. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return <BaMaStoriesStudio />;
}
