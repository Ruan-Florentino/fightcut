import { jsPDF } from "jspdf";
import { format } from "date-fns";
import { useAppStore } from "../store/useAppStore";

// Utils for generating styled PDFs for FightCut

const addHeader = (doc: jsPDF, title: string, date: string, name: string) => {
  doc.setFillColor(5, 5, 5); // very dark gray
  doc.rect(0, 0, 210, 40, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("FIGHTCUT", 15, 20);
  
  doc.setFontSize(10);
  doc.setTextColor(220, 20, 60); // Crimson
  doc.text(title.toUpperCase(), 15, 30);

  doc.setTextColor(142, 146, 153);
  doc.setFontSize(9);
  doc.text(`ATLETA: ${name.toUpperCase()}  |  DATA: ${date}`, 15, 36);
};

const addFooter = (doc: jsPDF) => {
  const pageHeight = doc.internal.pageSize.height;
  doc.setFontSize(8);
  doc.setTextColor(150);
  doc.setFont("helvetica", "italic");
  doc.text("Use o FightCut como ferramenta de organização.", 105, pageHeight - 15, { align: "center" });
  doc.text("Para cortes de peso, conte com treinador, nutricionista ou médico.", 105, pageHeight - 10, { align: "center" });
};

export const exportTrainingPDF = () => {
  const state = useAppStore.getState();
  const today = format(new Date(), 'yyyy-MM-dd');
  const trainingDay = state.trainingHistory[today];
  const profile = state.profile;
  if (!profile || !trainingDay || !trainingDay.sessions || trainingDay.sessions.length === 0) {
    alert("Nenhum treino registrado hoje.");
    return;
  }

  const doc = new jsPDF();
  addHeader(doc, "Relatório de Treino", today, profile.name);

  let y = 50;
  doc.setTextColor(0, 0, 0);

  trainingDay.sessions.forEach((session: any, index: number) => {
    if (session.type === 'init') return;
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`Treino ${index + 1}: ${session.type.toUpperCase()}`, 15, y);
    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Duração: ${session.duration} min | Intensidade: ${session.intensity}`, 15, y);
    y += 6;
    doc.text(`Sensação: ${session.feeling.toUpperCase()}`, 15, y);
    y += 8;

    if (session.muscleGroup) {
      doc.text(`Grupo Muscular: ${session.muscleGroup}`, 15, y);
      y += 6;
    }
    
    if (session.wodType) {
      doc.text(`WOD: ${session.wodType} | Tempo: ${session.time || '-'} | Reps: ${session.totalReps || '-'}`, 15, y);
      y += 6;
    }
    
    if (session.cardioType) {
      doc.text(`Cardio: ${session.cardioType} | Distância: ${session.distance || 0} km | Pace: ${session.pace || '-'}`, 15, y);
      y += 6;
    }

    if (session.exercises && session.exercises.length > 0) {
      doc.setFont("helvetica", "bold");
      doc.text("Exercícios:", 15, y);
      y += 6;
      doc.setFont("helvetica", "normal");
      session.exercises.forEach((ex: any) => {
        doc.text(`- ${ex.name}: ${ex.sets} séries x ${ex.reps} reps (${ex.weight}kg)`, 20, y);
        y += 6;
      });
    }

    if (session.notes) {
      y += 2;
      doc.setFont("helvetica", "italic");
      const lines = doc.splitTextToSize(`Notas: ${session.notes}`, 180);
      doc.text(lines, 15, y);
      y += (lines.length * 5) + 4;
      doc.setFont("helvetica", "normal");
    }

    y += 10;
    
    if (y > 270) {
      addFooter(doc);
      doc.addPage();
      y = 20;
    }
  });

  addFooter(doc);
  doc.save(`fightcut_treino_${today}.pdf`);
};

export const exportDietPDF = () => {
  const state = useAppStore.getState();
  const today = format(new Date(), 'yyyy-MM-dd');
  const dietDay = state.dietHistory[today];
  const profile = state.profile;
  const metabolism = state.metabolism;
  
  if (!profile || !dietDay) {
    alert("Nenhuma dieta registrada hoje.");
    return;
  }

  const doc = new jsPDF();
  addHeader(doc, "Relatório de Dieta", today, profile.name);

  let y = 50;
  doc.setTextColor(0, 0, 0);
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Resumo do Dia", 15, y);
  y += 8;
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`Calorias: ${dietDay.caloriesConsumed} / ${metabolism?.targetCalories || 0} kcal`, 15, y);
  y += 6;
  doc.text(`Proteína: ${dietDay.proteinConsumed.toFixed(1)}g | Carboidrato: ${dietDay.carbsConsumed.toFixed(1)}g | Gordura: ${dietDay.fatConsumed.toFixed(1)}g`, 15, y);
  y += 6;
  doc.text(`Água Consumida: ${(dietDay.waterConsumed / 1000).toFixed(1)} L`, 15, y);
  y += 12;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Refeições", 15, y);
  y += 8;

  dietDay.meals.forEach((meal: any) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(meal.name.toUpperCase(), 15, y);
    y += 6;
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    meal.foods.forEach((food: any) => {
      doc.text(`- ${food.name} (${food.grams}g) -> ${food.calories} kcal [P:${food.protein} C:${food.carbs} G:${food.fat}]`, 20, y);
      y += 6;
      
      if (y > 270) {
        addFooter(doc);
        doc.addPage();
        y = 20;
      }
    });
    
    y += 4;
  });

  addFooter(doc);
  doc.save(`fightcut_dieta_${today}.pdf`);
};

export const exportFullDiaryPDF = () => {
  const state = useAppStore.getState();
  const today = format(new Date(), 'yyyy-MM-dd');
  const profile = state.profile;
  const metabolism = state.metabolism;
  const dietDay = state.dietHistory[today];
  const trainingDay = state.trainingHistory[today];
  const checkIn = state.checkIns[today];
  const xp = state.gamification.xp;
  
  if (!profile) return;

  const doc = new jsPDF();
  addHeader(doc, "Diário do Camp", today, profile.name);

  let y = 50;
  doc.setTextColor(0, 0, 0);
  
  // Perfil e Peso
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Status do Atleta", 15, y);
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`Modalidade: ${profile.sport} | XP Total: ${xp}`, 15, y);
  y += 6;
  doc.text(`Peso Alvo: ${profile.targetWeight} kg`, 15, y);
  y += 6;
  if (checkIn) {
    doc.text(`Peso Registrado Hoje: ${checkIn.weight} kg (Diferença: ${(checkIn.weight - profile.targetWeight).toFixed(1)} kg)`, 15, y);
  } else {
    doc.text(`Peso Atual (Último Registro): ${profile.currentWeight} kg`, 15, y);
  }
  y += 12;

  // Dieta
  if (dietDay) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Resumo de Dieta", 15, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Calorias: ${dietDay.caloriesConsumed} / ${metabolism?.targetCalories || 0} kcal`, 15, y);
    y += 6;
    doc.text(`Macros (P/C/G): ${dietDay.proteinConsumed.toFixed(1)}g / ${dietDay.carbsConsumed.toFixed(1)}g / ${dietDay.fatConsumed.toFixed(1)}g`, 15, y);
    y += 6;
    doc.text(`Água Consumida: ${(dietDay.waterConsumed / 1000).toFixed(1)} L`, 15, y);
    y += 12;
  }

  // Treinos
  if (trainingDay && trainingDay.sessions && trainingDay.sessions.length > 0) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Treinos Realizados", 15, y);
    y += 8;
    
    trainingDay.sessions.forEach((s: any) => {
      if (s.type === 'init') return;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text(`- ${s.type.toUpperCase()}`, 15, y);
      y += 6;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.text(`  Duração: ${s.duration} min | Intensidade: ${s.intensity} | Sensação: ${s.feeling}`, 15, y);
      y += 6;

      if (s.muscleGroup) {
        doc.text(`  Grupo Muscular: ${s.muscleGroup}`, 15, y);
        y += 6;
      }
      
      if (s.wodType) {
        doc.text(`  WOD: ${s.wodType} | Tempo: ${s.time || '-'} | Reps: ${s.totalReps || '-'}`, 15, y);
        y += 6;
      }
      
      if (s.cardioType) {
        doc.text(`  Cardio: ${s.cardioType} | Distância: ${s.distance || 0} km | Pace: ${s.pace || '-'}`, 15, y);
        y += 6;
      }

      if (s.exercises && s.exercises.length > 0) {
        doc.text("  Exercícios:", 15, y);
        y += 6;
        s.exercises.forEach((ex: any) => {
          doc.text(`  - ${ex.name}: ${ex.sets} séries x ${ex.reps} reps (${ex.weight}kg)`, 15, y);
          y += 6;
        });
      }

      if (s.notes) {
        doc.text(`  Notas: ${s.notes}`, 15, y);
        y += 6;
      }
      
      if (y > 270) {
        addFooter(doc);
        doc.addPage();
        y = 20;
      }
    });
  } else {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Nenhum treino registrado hoje.", 15, y);
  }

  addFooter(doc);
  doc.save(`fightcut_diario_${today}.pdf`);
};
