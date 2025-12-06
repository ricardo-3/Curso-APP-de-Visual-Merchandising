import { GoogleGenAI } from "@google/genai";
import { CourseContent, Pillar, LessonVariation } from "../types";
import { CONTEXT_DATA } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLessonVariations = async (pillar: Pillar): Promise<LessonVariation[]> => {
  const context = CONTEXT_DATA[pillar.contextKey];
  
  const prompt = `
    Act as an expert educational designer assisting Rafael Ricardo Romero.
    Based strictly on the following context material about "${pillar.title}":
    ${context}

    Generate 10 distinct, progressive lesson variation titles and short descriptions for a student to choose from.
    The variations should range from beginner concepts to advanced applications found in the text.
    
    Return ONLY a JSON array with this structure:
    [
      { "id": "unique_id", "title": "Lesson Title", "description": "Short description" }
    ]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating variations:", error);
    // Fallback data in case of API failure to ensure app stability
    return Array.from({ length: 10 }).map((_, i) => ({
      id: `fallback_${i}`,
      title: `Lección ${i + 1} del pilar ${pillar.title}`,
      description: "Contenido detallado basado en la metodología de Rafael Romero."
    }));
  }
};

export const generateCourseContent = async (pillar: Pillar, lesson: LessonVariation): Promise<CourseContent> => {
  const context = CONTEXT_DATA[pillar.contextKey];

  const prompt = `
    Eres un mentor experto en Visual Merchandising (VM). Tu tarea es crear una "Mini-App" educativa paso a paso, basada EXCLUSIVAMENTE en el material de Rafael Ricardo Romero.
    
    Contexto Educativo: ${context}
    Tema del Pilar: ${pillar.title}
    Lección Específica: ${lesson.title} - ${lesson.description}

    Genera un objeto JSON estructurado para una presentación interactiva por módulos.
    
    Estructura JSON requerida:
    {
      "title": "Título Impactante del Curso",
      "introduction": "Bienvenida inspiradora y contexto general del tema. (Máx 60 palabras)",
      "objectives": ["Objetivo 1", "Objetivo 2", "Objetivo 3"],
      "modules": [
        {
          "title": "Título del Módulo (ej. La Regla de Oro)",
          "content": "Contenido educativo rico y formateado (Markdown). Usa listas, negritas para conceptos clave. Debe ser suficiente para llenar una 'diapositiva' de lectura.",
          "imageDescription": "Descripción MUY VISUAL y detallada para una imagen de referencia (ej. 'Primer plano de un maniquí con iluminación cenital dramática en fondo oscuro, destacando texturas de seda').",
          "keyTakeaway": "Un 'Tip de Experto' breve y memorable."
        }
      ],
      "practicalExercise": {
        "title": "Desafío VM",
        "description": "Un escenario práctico realista donde el alumno debe aplicar lo aprendido.",
        "steps": ["Paso 1: Análisis...", "Paso 2: Acción...", "Paso 3: Resultado..."]
      },
      "quiz": [
        {
          "question": "Pregunta situacional o teórica",
          "options": ["Opción A", "Opción B", "Opción C", "Opción D"],
          "correctAnswer": 0, 
          "explanation": "Breve explicación de por qué es correcta."
        }
      ],
      "summary": "Mensaje final de mentoría alentando a aplicar el conocimiento."
    }
    
    REQUISITOS:
    - Genera ENTRE 5 y 7 Módulos.
    - El tono debe ser profesional, apasionado por el retail y muy didáctico (Estilo Rafael Romero).
    - Todo en Español.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        thinkingConfig: { thinkingBudget: 1024 } 
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating course:", error);
    throw new Error("No se pudo generar el contenido del curso. Por favor intenta nuevamente.");
  }
};