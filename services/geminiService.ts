import { GoogleGenAI, Type } from "@google/genai";
import type { GenerationOptions, GenerationResult, SocialMediaPost, SearchSource } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generatePrompt = (sourceMaterial: { extractedText: string; urls: string[] }, options: GenerationOptions): string => {
    const { platforms, postFormat, textLength, focusOnContentOnly, useGoogleSearch } = options;
    const { extractedText, urls } = sourceMaterial;

    let prompt = `Du er en ekspert på sosiale medier for Stine Sofies Stiftelse, en norsk organisasjon som jobber for en barndom uten vold og overgrep. Målet ditt er å lage engasjerende innhold basert på faglig materiale for å øke bevisstheten og kunnskapen hos målgruppen.

**Oppdrag:**
Analyser kildematerialet under og lag forslag til sosiale medier-poster for følgende plattformer: ${platforms.join(', ')}.

**Kildemateriale:**
`;

    if (extractedText) {
        prompt += `--- START PÅ TEKSTINNHOLD ---\n${extractedText}\n--- SLUTT PÅ TEKSTINNHOLD ---\n\n`;
    }

    if (urls.length > 0) {
        prompt += `Innholdet er også basert på følgende lenker (du har ikke direkte tilgang, men anta at innholdet er relatert til temaene i tekstutdraget):\n${urls.map(url => `- ${url}`).join('\n')}\n\n`;
    }

    prompt += `**Instruksjoner for innhold:**
1.  **Oppsummering:** Start med en kort, nøytral oppsummering av hovedpoengene i kildematerialet (2-4 setninger).
2.  **Poster:** Lag ${platforms.length > 0 ? platforms.length : 1} post(er), én for hver valgt plattform.
    -   **Plattformtilpasning:** Tilpass tone, stil og format til hver enkelt plattform.
    -   **Format:** Følg formatet: ${postFormat}.
    -   **Lengde:** Teksten skal ha lengden: ${textLength}.
    -   **Fokus:** ${focusOnContentOnly ? 'Fokuser KUN på det faglige innholdet fra kildematerialet. Ikke nevn Stine Sofies Stiftelse, forskere, eller andre organisasjoner.' : 'Knytt innholdet til Stine Sofies Stiftelse og deres arbeid. Nevn gjerne stiftelsen og relevante eksperter hvis de er nevnt i kildematerialet.'}
`;

    if (options.includeVisuals) {
        prompt += `3.  **Visuelt forslag:** For hver post, gi et konkret forslag til et bilde, en illustrasjon eller en kort video som passer til innholdet. Beskriv motivet tydelig.\n`;
    }

    prompt += `\n**Output Format:**\n`;
    if (useGoogleSearch) {
        prompt += `Vennligst returner svaret ditt som en JSON-string (men ikke sett content-type header) som kan parses direkte. Strukturen skal være: \`\`\`json\n{"summary": "...", "posts": [{"platform": "...", "text": "...", "visualSuggestion": "..."}]}\n\`\`\``;
    } else {
        prompt += `Svaret ditt MÅ være en gyldig JSON-objekt som følger det gitte skjemaet.`;
    }
    return prompt;
};


const parseTextAsJson = (text: string): GenerationResult | null => {
    const match = text.match(/```json\s*([\s\S]*?)\s*```/);
    const jsonString = match ? match[1] : text;

    try {
        return JSON.parse(jsonString);
    } catch (e) {
        console.error("Failed to parse response as JSON:", jsonString);
        return null;
    }
};


export const generateSocialMediaPosts = async (
    sourceMaterial: { extractedText: string; urls: string[] },
    options: GenerationOptions
): Promise<GenerationResult> => {
    
    const prompt = generatePrompt(sourceMaterial, options);
    const model = 'gemini-2.5-flash';

    const config: any = {};
    
    if (options.useGoogleSearch) {
        config.tools = [{googleSearch: {}}];
    } else {
        config.responseMimeType = "application/json";
        config.responseSchema = {
            type: Type.OBJECT,
            properties: {
                summary: {
                    type: Type.STRING,
                    description: "En kort, nøytral oppsummering av kildematerialet."
                },
                posts: {
                    type: Type.ARRAY,
                    description: "En liste med forslag til sosiale medier-poster.",
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            platform: { type: Type.STRING, enum: options.platforms, description: "Plattformen posten er for (f.eks. Instagram, Facebook)." },
                            text: { type: Type.STRING, description: "Teksten til posten." },
                            ...(options.includeVisuals && {
                                visualSuggestion: { type: Type.STRING, description: "Et konkret forslag til bilde eller illustrasjon." }
                            })
                        },
                        required: ["platform", "text"]
                    }
                }
            },
            required: ["summary", "posts"]
        };
    }

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: config,
        });

        const responseText = response.text;
        
        let generationResult: GenerationResult | null;
        
        if (options.useGoogleSearch) {
            generationResult = parseTextAsJson(responseText);
            if (!generationResult) {
                throw new Error("Klarte ikke å tolke svaret fra AI-tjenesten (med Google Søk). Svaret var ikke gyldig JSON.");
            }
            
            const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
            if (groundingMetadata?.groundingChunks) {
                const sources = groundingMetadata.groundingChunks
                    .map((chunk: any) => chunk.web)
                    .filter((web: any) => web && web.uri)
                    .map((web: any): SearchSource => ({ uri: web.uri, title: web.title || web.uri }));
                generationResult.searchSources = sources;
            }
        } else {
            generationResult = JSON.parse(responseText);
        }

        if (!generationResult) {
            throw new Error("AI-tjenesten returnerte et tomt eller ugyldig svar.");
        }

        if (options.includeVisuals) {
            const imagePromises = generationResult.posts.map(async (post) => {
                if (post.visualSuggestion) {
                    try {
                        const imageResponse = await ai.models.generateImages({
                            model: 'imagen-4.0-generate-001',
                            prompt: `Fotorealistisk bilde for en sosial medier-post for en veldedig organisasjon som jobber for barn. Tema: ${post.visualSuggestion}`,
                            config: {
                                numberOfImages: 1,
                                outputMimeType: 'image/jpeg',
                                aspectRatio: '1:1',
                            }
                        });
                        const base64Image = imageResponse.generatedImages[0].image.imageBytes;
                        return { ...post, generatedImage: `data:image/jpeg;base64,${base64Image}` };
                    } catch (imageError) {
                        console.error(`Failed to generate image for ${post.platform}:`, imageError);
                        return post;
                    }
                }
                return post;
            });
            generationResult.posts = await Promise.all(imagePromises);
        }
        
        return generationResult;

    } catch (error) {
        console.error("Error generating content:", error);
        if (error instanceof SyntaxError) {
             throw new Error("Klarte ikke å tolke svaret fra AI-tjenesten som gyldig JSON. Prøv igjen.");
        }
        throw new Error((error as Error).message || "Kunne ikke generere innhold fra AI-tjenesten. Sjekk konsollen for detaljer.");
    }
};