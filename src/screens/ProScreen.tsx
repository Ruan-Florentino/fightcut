import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { SafeImageBackground } from '../components/SafeImageBackground';
import { CheckCircle2, Flame, Shield, ArrowLeft, Crown } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import fighterBg from '../assets/images/fighter_running_dagestan_bright_1783094541466.jpg';

interface ProScreenProps {
  onBack: () => void;
}

export function ProScreen({ onBack }: ProScreenProps) {
  const { setPro, isPro } = useAppStore();

  const handleActivatePro = () => {
    setPro();
    alert("FIGHTCUT PRO ATIVADO!");
    onBack();
  };

  return (
    <div className="min-h-screen bg-[#070A0F] text-white pb-20 relative overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-[500px] pointer-events-none z-0">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1526676537331-7927c65f964d?auto=format&fit=crop&w=1200&q=80"
          fallbackType="mountainCamp"
          className="absolute inset-0 z-0"
          overlayOpacity={0.6}
        />
      </div>
      
      <main className="relative z-10 max-w-md mx-auto px-4 pt-6">
        <button onClick={onBack} className="w-10 h-10 bg-[#0B0F14] border border-white/5 flex items-center justify-center mb-6 hover:bg-white/10 transition-colors rounded-sm text-[#8e9299] hover:text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
          <ArrowLeft size={18} className="relative z-10" />
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#c9a45c]/10 border border-[#c9a45c]/30 mb-6 rounded-sm">
            <Crown size={32} className="text-[#c9a45c]" />
          </div>
          <h1 className="text-4xl font-display font-black tracking-tighter mb-4 uppercase leading-none">
            FIGHTCUT PRO
          </h1>
          <p className="text-[#8e9299] font-bold text-[9px] uppercase tracking-[0.2em] leading-relaxed max-w-[280px] mx-auto">
            SEU CAMP SEM IMPROVISO.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="space-y-3 mb-10">
          
          {/* Plan 1 */}
          <div className="camp-card p-5 cursor-pointer group">
            <div className="camp-texture-carbon opacity-20" />
            <div className="flex justify-between items-center mb-2 relative z-10">
              <h3 className="font-display font-black text-lg uppercase tracking-widest text-white group-hover:text-[#c9a45c] transition-colors">CAMP MENSAL</h3>
              <span className="text-xl font-display font-black text-white">R$ 19,90<span className="text-[9px] uppercase tracking-[0.15em] text-[#8e9299] ml-1">/MÊS</span></span>
            </div>
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#8e9299] relative z-10">PARA CONTROLAR O CAMP ATUAL.</p>
          </div>

          {/* Plan 2 - Recommended */}
          <div 
            className="p-5 relative overflow-hidden cursor-pointer rounded-sm border border-[#c9a45c] bg-[#c9a45c]/5 group"
            style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(201,164,92,0.03) 0px, rgba(201,164,92,0.03) 1px, transparent 1px, transparent 6px)' }}
          >
            <div className="absolute top-0 right-0 bg-[#c9a45c] text-[#070A0F] text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1 z-10">
              MAIS ESCOLHIDO
            </div>
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#c9a45c] z-10" />
            <div className="flex justify-between items-center mb-2 mt-1 relative z-10">
              <h3 className="font-display font-black text-xl text-white uppercase tracking-wider group-hover:text-[#c9a45c] transition-colors">CAMP 8 SEMANAS</h3>
              <span className="text-2xl font-display font-black text-[#c9a45c]">R$ 49,90</span>
            </div>
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#c9a45c]/70 relative z-10">ACESSO TOTAL POR 2 MESES. PAGAMENTO ÚNICO.</p>
          </div>

          {/* Plan 3 */}
          <div className="camp-card p-5 cursor-pointer group">
            <div className="camp-texture-carbon opacity-20" />
            <div className="flex justify-between items-center mb-2 relative z-10">
              <h3 className="font-display font-black text-lg uppercase tracking-widest text-white group-hover:text-[#c9a45c] transition-colors">FIGHT SEASON</h3>
              <span className="text-xl font-display font-black text-white">R$ 79,90<span className="text-[9px] uppercase tracking-[0.15em] text-[#8e9299] ml-1">/ANO</span></span>
            </div>
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#8e9299] relative z-10">PARA QUEM FAZ VÁRIOS CAMPS NO ANO.</p>
          </div>
        </div>

        {/* Benefits */}
        <div className="camp-card p-6 mb-10 group">
          <div className="camp-texture-stone" />
          <h2 className="text-[10px] font-bold mb-6 uppercase tracking-[0.2em] text-[#8e9299] flex items-center gap-2 relative z-10">
            <Crown size={12} className="text-[#c9a45c]" /> BENEFÍCIOS DO MODO PRO
          </h2>
          <div className="grid gap-4 relative z-10">
            {[
              'Camps e rotinas ilimitadas',
              'Histórico completo de pesagem e corte',
              'Análise detalhada de calorias',
              'Check-ins completos',
              'Missões de disciplina personalizadas',
              'Gráficos avançados de evolução',
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-4">
                <CheckCircle2 size={16} className="text-[#c9a45c]" strokeWidth={2} />
                <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-white leading-tight">{benefit}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center relative">
          <Button 
            className="w-full h-14 bg-[#c9a45c] text-black hover:bg-[#b08e4d] font-black tracking-[0.2em] text-[11px] uppercase border-none rounded-sm transition-colors relative overflow-hidden group"
            onClick={handleActivatePro}
            disabled={isPro}
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=300&q=80')] opacity-20 bg-cover bg-center grayscale mix-blend-luminosity pointer-events-none group-hover:scale-110 transition-transform duration-700" />
            <span className="relative z-10">{isPro ? 'MODO PRO ATIVO' : 'ATIVAR MODO PRO'}</span>
          </Button>
          <p className="text-[8px] font-bold text-[#8e9299] mt-4 uppercase tracking-[0.2em]">CANCELE QUANDO QUISER. SEM CONTRATO.</p>
        </div>
      </main>
    </div>
  );
}
