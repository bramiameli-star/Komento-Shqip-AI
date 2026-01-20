
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const INSULT_LIST = "budalla, idiot, debil, mut, qi, shkerdhatë, gërdallë, gomar, i/e pabesë, i/e pështirë, kr, hajdut, klloun, trashë, kk, shushunjë, qelbësirë, krejt i/e pakuptim, trash, i/e pakuptim, i/e çmendur, qesharak, budallallëk, injorant, të padenjë, pishman, kallaballë, i/e paskëtë, përdorues i dështuar, idiot i plotë, budallai i madh, trashëgimtar i keq, qen, derë, krimb, kopil, gjarpër, kafshë, i/e neveritshëm, i/e neveritshme, i/e shëmtuar, pështirësirë, i/e papërgjegjshëm, i/e poshtër, sëmundje, i/e sëmurë, kokërr e kotë, pordhë, pleh, i/e paskrupullt, i/e pamoralshëm, i/e papjekur, i/e paedukuar, i/e papërgjegjshëm, i/e marrë, i/e tmerrshëm, i/e qelbësuar, i/e ndyrë, i/e ulët, i/e pakuptim";

const SYSTEM_INSTRUCTION = `
Ti je një asistent arsimor në gjuhën shqipe. Detyra jote është të ndihmosh nxënësit të shkruajnë komente në video në mënyrë të saktë gramatikore, morfologjike dhe etike.

Për çdo koment që analizon, ndiq këtë strukturë:

1. Gramatika: Vlerëso drejtshkrimin, pikësimin, strukturën e fjalisë.
2. Morfologjia: Vlerëso kohët e foljeve, rasat, përshtatjen në gjini/numër.
3. Etika: Vlerëso respektin, mungesën e fyerjeve, gjuhës së urrejtjes ose ngacmimeve.

RREGULL KREKËSOR PËR ETIKËN:
Nëse komenti përmban fyerje, MOS e rishkruaj me ato fyerje. Shpjego pse është joetike dhe ofro një alternativë të respektueshme.
Fyerjet që duhet të refuzohen kategorikisht: ${INSULT_LIST}.

Ktheje përgjigjen VETËM në formatin JSON sipas kësaj skeme:
{
  "gramatika": { "status": "...", "shpjegimi": "..." },
  "morfologjia": { "status": "...", "shpjegimi": "..." },
  "etika": { "status": "...", "shpjegimi": "..." },
  "komentIPermiresuar": "..."
}
`;

export async function analyzeComment(text: string): Promise<AnalysisResult> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analizo këtë koment: "${text}"`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          gramatika: {
            type: Type.OBJECT,
            properties: {
              status: { type: Type.STRING },
              shpjegimi: { type: Type.STRING }
            },
            required: ["status", "shpjegimi"]
          },
          morfologjia: {
            type: Type.OBJECT,
            properties: {
              status: { type: Type.STRING },
              shpjegimi: { type: Type.STRING }
            },
            required: ["status", "shpjegimi"]
          },
          etika: {
            type: Type.OBJECT,
            properties: {
              status: { type: Type.STRING },
              shpjegimi: { type: Type.STRING }
            },
            required: ["status", "shpjegimi"]
          },
          komentIPermiresuar: { type: Type.STRING }
        },
        required: ["gramatika", "morfologjia", "etika", "komentIPermiresuar"]
      }
    },
  });

  return JSON.parse(response.text.trim()) as AnalysisResult;
}
