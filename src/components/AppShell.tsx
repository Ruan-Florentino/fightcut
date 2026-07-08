import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Onboarding } from '../screens/Onboarding';
import { Dashboard } from '../screens/Dashboard';
import { WeightTracker } from '../screens/WeightTracker';
import { DietScreen } from '../screens/DietScreen';
import { TrainingScreen } from '../screens/TrainingScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { BottomNav, Tab } from './BottomNav';
import { motion, AnimatePresence } from 'motion/react';

import { LandingScreen } from '../screens/LandingScreen';
import { ProScreen } from '../screens/ProScreen';

export function AppShell() {
  const hasOnboarded = useAppStore(state => state.hasOnboarded);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [showLanding, setShowLanding] = useState(!hasOnboarded);
  const [showPro, setShowPro] = useState(false);

  if (showPro) {
    return <ProScreen onBack={() => setShowPro(false)} />;
  }

  if (showLanding) {
    return <LandingScreen onStart={() => setShowLanding(false)} onShowPro={() => setShowPro(true)} />;
  }

  if (!hasOnboarded) {
    return <Onboarding />;
  }

  return (
    <div className="min-h-screen bg-fc-black text-white selection:bg-fc-crimson selection:text-white pb-36 font-sans">
      <main className="relative z-10 max-w-[430px] mx-auto min-h-screen shadow-2xl bg-fc-black border-x border-white/5 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.15 }}
            className="px-4 pt-6 pb-8 min-h-screen"
          >
            {activeTab === 'home' && <Dashboard onNavigate={setActiveTab} onShowPro={() => setShowPro(true)} />}
            {activeTab === 'weight' && <WeightTracker />}
            {activeTab === 'diet' && <DietScreen />}
            {activeTab === 'training' && <TrainingScreen />}
            {activeTab === 'profile' && <ProfileScreen onShowPro={() => setShowPro(true)} />}
          </motion.div>
        </AnimatePresence>
        
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </main>
    </div>
  );
}
