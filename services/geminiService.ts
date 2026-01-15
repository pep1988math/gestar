
import { GoogleGenAI } from "@google/genai";
import { Student, Observation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStudentSummary = async (student: Student, observations: Observation[]): Promise<{summary: string, recommendations: string[]}> => {
  const model = 'gemini-3-flash-preview';
  
  const observationsText = observations
    .map(o => `[${o.date}] ${o.teacher} (${o.category}): ${o.content}`)
    .join('\n');

  const prompt = `
    Como asesor pedagógico experto de la escuela Sowell, analiza el historial del siguiente alumno y genera un informe de acciones recomendadas.
    
    Alumno: ${student.firstName} ${student.lastName} (${student.grade})
    
    Observaciones recientes:
    ${observationsText}
    
    Por favor, responde en formato JSON estrictamente (sin markdown alrededor) con la siguiente estructura:
    {
      "summary": "Un resumen ejecutivo de la situación actual (max 300 caracteres).",
      "recommendations": [
        "Acción concreta 1 (ej: Citar a la familia para conversar sobre la puntualidad)",
        "Acción concreta 2 (ej: Refuerzo positivo en el área de Lengua)",
        "Acción concreta 3"
      ]
    }
    
    Considera:
    1. Si hay muchas faltas o llegadas tarde, sugiere reunión familiar.
    2. Si hay mejora académica, sugiere reconocimiento público.
    3. Si hay conflictos de conducta, sugiere intervención del equipo de orientación.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.4, // Lower temperature for more consistent pedagogical advice
        responseMimeType: "application/json"
      }
    });
    
    const result = JSON.parse(response.text || '{"summary": "Sin datos", "recommendations": []}');
    return result;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      summary: "Error al procesar el análisis pedagógico.",
      recommendations: ["Intentar nuevamente el análisis manual", "Revisar la conexión con el servidor de IA"]
    };
  }
};
