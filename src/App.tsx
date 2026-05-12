/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cat, 
  Search, 
  Layers, 
  Lightbulb, 
  Play, 
  ChevronRight, 
  Heart, 
  RefreshCw, 
  Sparkles,
  Zap
} from 'lucide-react';
import { generateStoryboard, Storyboard } from './services/gemini';

// --- Analysis Content ---
const ANALYSIS_DATA = [
  {
    id: 1,
    title: "Building Emotion Without Voice",
    content: "Creators use extreme exaggeration of facial features (enlarged eyes for sadness, small pupils for fear) and body language (huddling, trembling). Sound effects (SFX) and specific musical keys (minor for sad, upbeat for happy) replace the need for dialogue."
  },
  {
    id: 2,
    title: "Connecting Scenes",
    content: "Scenes are connected through 'Causality Loops'. Each scene ends with a physical action that triggers the next. If a character drops an item in Scene A, Scene B starts with the item landing or someone reacting to it. Sudden zooms and hard cuts keep the energy high."
  },
  {
    id: 3,
    title: "Maintaining Curiosity",
    content: "The 'Mystery Object' technique: A box shows up, or a character stares at something off-screen. By not showing the viewer what the character is seeing immediately, curiosity peaks. The 'What's Next' stakes are always clear."
  },
  {
    id: 4,
    title: "Why Viewers Keep Watching",
    content: "High-frequency emotional rewards. These videos are often less than 60 seconds and deliver 3-4 emotional shifts (Curiosity -> Sadness -> Empathy -> Joy). The brain craves the resolution of the micro-tension created early on."
  },
  {
    id: 5,
    title: "Character Reaction Psychology",
    content: "Reactions follow the 'Universal Signal' pattern. They aren't subtle; they are ionic. Tears are like waterfalls, hearts appear in eyes, or characters literally deflate when sad. This triggers mirror neurons in viewers instantly."
  },
  {
    id: 6,
    title: "Scene Pacing",
    content: "Blink-and-you-miss-it beats. Most scenes last between 1.5 to 3 seconds. Important beats get a slightly longer 'hold' (4s) to let the emotion sink in, followed by a fast resolution."
  },
  {
    id: 7,
    title: "Story Structure",
    content: "The simplified Save The Cat: 1. Hook (Mystery/Cute), 2. Trouble (Inciting incident/Sadness), 3. Choice (Character decides to help/change), 4. Transformation/Rescue, 5. Happy Ending."
  },
  {
    id: 8,
    title: "Emotional Progression",
    content: "Low -> High -> Very Low -> Peak High. It starts neutral, hits a high cute point, drops into a 'pit' of sadness or difficulty, then ends at the emotional peak of relief or love."
  },
  {
    id: 9,
    title: "Visual Storytelling Tricks",
    content: "Squash and Stretch (making characters look soft/liquid), Impact Frames (white flashes on significant beats), and Floating Symbols (question marks, exclamation points, broken hearts) to communicate state without words."
  },
  {
    id: 10,
    title: "Recreating the Style",
    content: "Focus on character 'Appeal' (big heads, large eyes). Use a frame rate that feels 'snappy' (12-24fps). Prioritize the 'Internal feeling' over the external plot. Use warm, vibrant lighting for the resolutions."
  }
];

// --- Sample Breakdown ---
const BREAKDOWN_SCENES = [
  {
    title: "The Hook",
    visual: "A tiny stray cat is shivering under a single cardboard leaf shown in a close-up.",
    trick: "Low-angle shot to make the cat look vulnerable.",
    emotion: "Pity/Sadness"
  },
  {
    title: "The Encounter",
    visual: "A pair of big boots walk into frame. The cat looks up with wide, watery eyes.",
    trick: "Extreme Close-up on the eyes to 'mirror' the sadness.",
    emotion: "Hope/Curiosity"
  },
  {
    title: "The Struggle",
    visual: "The hand reaches out, but the cat flinches and cowers further back.",
    trick: "Trembling line animation to show fear.",
    emotion: "Tension"
  },
  {
    title: "The Resolution",
    visual: "The hand places a tiny warm bowl of milk. The cat slowly steps forward and purrs.",
    trick: "Floating hearts appear around the cat.",
    emotion: "Relief/Joy"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'analysis' | 'breakdown' | 'lab'>('analysis');
  const [prompt, setPrompt] = useState('');
  const [storyboard, setStoryboard] = useState<Storyboard | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateStoryboard(prompt);
      setStoryboard(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF0] text-slate-800 font-sans selection:bg-pink-100">
      {/* Header */}
      <header className="py-12 px-6 max-w-4xl mx-auto text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-600 rounded-full text-sm font-medium mb-6"
        >
          <Cat size={16} /> Exploring the MeowMeow Style
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4 italic">
          Silent Storytelling <span className="text-pink-500">Lab</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Deconstructing the emotional mechanics of modern viral silent animations.
        </p>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#FFFBF0]/80 backdrop-blur-md border-b border-orange-100 px-4 py-3">
        <div className="max-w-4xl mx-auto flex justify-center gap-1 md:gap-4 overflow-x-auto no-scrollbar">
          <TabButton 
            active={activeTab === 'analysis'} 
            onClick={() => setActiveTab('analysis')}
            icon={<Search size={18} />}
            label="Analysis"
          />
          <TabButton 
            active={activeTab === 'breakdown'} 
            onClick={() => setActiveTab('breakdown')}
            icon={<Layers size={18} />}
            label="Sample Breakdown"
          />
          <TabButton 
            active={activeTab === 'lab'} 
            onClick={() => setActiveTab('lab')}
            icon={<Sparkles size={18} />}
            label="Story Lab AI"
          />
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'analysis' && (
            <motion.div
              key="analysis"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {ANALYSIS_DATA.map((item, idx) => (
                <div key={item.id} className="bg-white p-6 rounded-3xl border border-orange-50 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-50 text-pink-500 flex items-center justify-center font-bold text-xs">
                      {item.id}
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'breakdown' && (
            <motion.div
              key="breakdown"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-[2rem] border border-orange-100 shadow-sm">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Play className="fill-pink-500 text-pink-500" size={24} />
                  Case Study: "The Stray Under the Leaf"
                </h2>
                <div className="relative border-l-2 border-pink-100 ml-4 pl-8 space-y-12">
                  {BREAKDOWN_SCENES.map((scene, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-[2.55rem] top-1 w-4 h-4 rounded-full bg-pink-500 border-4 border-white shadow-sm" />
                      <div className="bg-slate-50 p-6 rounded-2xl">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="bg-pink-100 text-pink-700 px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">
                            {scene.title}
                          </span>
                          <span className="bg-blue-100 text-blue-700 px-3 py-0.5 rounded-full text-xs font-bold">
                            {scene.emotion}
                          </span>
                        </div>
                        <p className="text-slate-800 font-medium mb-3 italic">"{scene.visual}"</p>
                        <div className="flex items-center gap-2 text-slate-500 text-xs bg-white/50 p-2 rounded-lg inline-block">
                          <Zap size={14} className="text-orange-400" />
                          <span className="font-bold">Visual Trick:</span> {scene.trick}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'lab' && (
            <motion.div
              key="lab"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-[2rem] border border-orange-100 shadow-sm text-center">
                <Lightbulb className="mx-auto text-yellow-400 mb-4" size={40} />
                <h2 className="text-2xl font-bold mb-2">Recreate the Magic</h2>
                <p className="text-slate-500 mb-8 max-w-md mx-auto">
                  Describe a seed of an idea, and our AI will storyboard it using the MeowMeow principles.
                </p>
                <div className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
                  <input 
                    type="text" 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., A robot finds a broken toy dog..."
                    className="flex-grow px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                  />
                  <button 
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt.trim()}
                    className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
                  >
                    {isGenerating ? <RefreshCw className="animate-spin" size={20} /> : <Sparkles size={20} />}
                    {isGenerating ? 'Drafting...' : 'Generate Storyboard'}
                  </button>
                </div>
              </div>

              {storyboard && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  <div className="bg-white p-8 rounded-[2rem] border-2 border-pink-200 shadow-xl overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100 rounded-full -mr-16 -mt-16 opacity-50" />
                    
                    <h3 className="text-3xl font-black text-slate-900 mb-2 relative">{storyboard.title}</h3>
                    <p className="text-pink-600 font-bold mb-8 flex items-center gap-2 relative">
                      <Zap size={18} /> Hook: {storyboard.hook}
                    </p>

                    <div className="space-y-6 relative">
                      {storyboard.scenes.map((scene, idx) => (
                        <div key={idx} className="group">
                          <div className="flex gap-6 items-start">
                            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold text-xl flex-shrink-0 group-hover:bg-pink-500 transition-colors">
                              {idx + 1}
                            </div>
                            <div className="flex-grow pt-1">
                              <h4 className="font-bold text-lg mb-1">{scene.title}</h4>
                              <p className="text-slate-600 mb-4">{scene.description}</p>
                              <div className="flex flex-wrap gap-2">
                                <span className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-lg text-xs font-bold border border-yellow-100 flex items-center gap-1">
                                  <Lightbulb size={12} /> {scene.visualTrick}
                                </span>
                                <span className="bg-pink-50 text-pink-700 px-3 py-1 rounded-lg text-xs font-bold border border-pink-100 flex items-center gap-1">
                                  <Heart size={12} className="fill-pink-700" /> {scene.emotion}
                                </span>
                              </div>
                            </div>
                          </div>
                          {idx !== storyboard.scenes.length - 1 && (
                            <div className="ml-6 my-4 border-l-2 border-dashed border-slate-200 h-8" />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-12 pt-8 border-t border-slate-100">
                      <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Zap className="text-orange-400" size={18} /> Animation Tips
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {storyboard.recreationTips.map((tip, idx) => (
                          <div key={idx} className="bg-slate-50 p-4 rounded-xl text-sm text-slate-600 flex gap-3">
                            <ChevronRight size={16} className="text-pink-400 flex-shrink-0" />
                            {tip}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-orange-100 text-center text-slate-400 text-sm">
        <p>Built to study the art of silent cartoons.</p>
        <p className="mt-2 text-xs">A tribute to the storytelling excellence of creators like HL MeowMeow.</p>
      </footer>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`
        flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap
        ${active 
          ? 'bg-slate-900 text-white shadow-lg scale-105' 
          : 'bg-white text-slate-500 hover:bg-orange-50 border border-orange-100'
        }
      `}
    >
      {icon}
      {label}
    </button>
  );
}
