import React from 'react';
import { X, FileText, Download, Activity, Utensils } from 'lucide-react';
import { Button } from '../components/Button';
import { exportTrainingPDF, exportDietPDF, exportFullDiaryPDF } from '../utils/pdfExport';

export function ReportsModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0B0F14] border border-white/5 w-full max-w-sm rounded-sm p-6 space-y-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-10 mix-blend-overlay pointer-events-none" />
        <div className="flex justify-between items-center relative z-10">
          <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">RELATÓRIOS DO CAMP</h3>
          <button onClick={onClose} className="text-[#8e9299] hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4 relative z-10">
          <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest leading-relaxed">
            Exporte o diário do seu camp para enviar ao seu treinador, nutricionista ou para manter seu histórico seguro.
          </p>
          
          <div className="space-y-3">
            <button 
              onClick={exportFullDiaryPDF}
              className="w-full bg-fc-crimson/10 border border-fc-crimson/30 rounded-sm p-4 flex items-center gap-4 hover:bg-fc-crimson/20 transition-colors group"
            >
              <div className="bg-fc-crimson/20 p-2 rounded-sm text-fc-crimson group-hover:bg-fc-crimson group-hover:text-white transition-colors">
                <FileText size={20} />
              </div>
              <div className="text-left flex-1">
                <h4 className="font-bold text-white text-sm uppercase tracking-widest">Diário Completo</h4>
                <p className="text-[9px] text-fc-crimson uppercase font-bold tracking-widest mt-1">Peso, Treino, Dieta e Água</p>
              </div>
              <Download size={16} className="text-[#8e9299] group-hover:text-white transition-colors" />
            </button>

            <button 
              onClick={exportTrainingPDF}
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-4 flex items-center gap-4 hover:bg-white/5 transition-colors group"
            >
              <div className="bg-white/5 p-2 rounded-sm text-[#8e9299] group-hover:text-white transition-colors">
                <Activity size={20} />
              </div>
              <div className="text-left flex-1">
                <h4 className="font-bold text-white text-sm uppercase tracking-widest">Apenas Treino</h4>
                <p className="text-[9px] text-[#8e9299] uppercase font-bold tracking-widest mt-1">Sessões, WODs, Musculação</p>
              </div>
              <Download size={16} className="text-[#8e9299] group-hover:text-white transition-colors" />
            </button>

            <button 
              onClick={exportDietPDF}
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-4 flex items-center gap-4 hover:bg-white/5 transition-colors group"
            >
              <div className="bg-white/5 p-2 rounded-sm text-[#8e9299] group-hover:text-white transition-colors">
                <Utensils size={20} />
              </div>
              <div className="text-left flex-1">
                <h4 className="font-bold text-white text-sm uppercase tracking-widest">Apenas Dieta</h4>
                <p className="text-[9px] text-[#8e9299] uppercase font-bold tracking-widest mt-1">Macros e Refeições do dia</p>
              </div>
              <Download size={16} className="text-[#8e9299] group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        <div className="pt-2">
          <Button onClick={onClose} className="w-full h-12 flex items-center justify-center gap-2">
            Fechar
          </Button>
        </div>
      </div>
    </div>
  );
}
