import React, { useState } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { OptionsPanel } from './components/OptionsPanel';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ResultsDisplay } from './components/ResultsDisplay';
import { generateSocialMediaPosts } from './services/geminiService';
import { Platform, PostFormat, TextLength, GenerationOptions, GenerationResult } from './types';
import { UrlInput } from './components/UrlInput';

declare const pdfjsLib: any;
declare const mammoth: any;

type AppState = 'CONFIG' | 'LOADING';
type InputType = 'file' | 'url';

// Advanced file reader with specific error handling
const extractTextFromFile = async (file: File): Promise<string> => {
    switch (file.type) {
        case 'application/pdf':
            try {
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
                const numPages = pdf.numPages;
                const pagesText = [];
                for (let i = 1; i <= numPages; i++) {
                    try {
                        const page = await pdf.getPage(i);
                        const textContent = await page.getTextContent();
                        const pageText = textContent.items.map((item: any) => item.str).join(' ');
                        pagesText.push(pageText);
                    } catch (pageError) {
                        // Log på norsk og fortsett
                        console.warn(`Kunne ikke lese side ${i} i PDF-filen "${file.name}". Fortsetter med neste side.`, pageError);
                    }
                }
                
                if (pagesText.length === 0 && numPages > 0) {
                    throw new Error(`Klarte ikke å hente ut noe tekstinnhold fra PDF-filen "${file.name}". Filen kan inneholde kun bilder eller være skadet.`);
                }

                return pagesText.join('\n\n');
            } catch (error: any) {
                // Mer spesifikk feilhåndtering
                if (error.name === 'PasswordException') {
                    throw new Error(`PDF-filen "${file.name}" er passordbeskyttet. Vennligst fjern passordet og prøv igjen.`);
                }
                if (error.name === 'InvalidPDFException') {
                     throw new Error(`Formatet på PDF-filen "${file.name}" er ugyldig eller skadet. Prøv å åpne og lagre den på nytt i en PDF-leser.`);
                }
                // Fallback med mer detaljer
                throw new Error(`En uventet feil oppstod under lesing av PDF-filen "${file.name}". Detaljer: ${error.message || 'Ukjent feil'}`);
            }

        case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        case 'application/msword':
            try {
                const arrayBuffer = await file.arrayBuffer();
                const result = await mammoth.extractRawText({ arrayBuffer });
                return result.value;
            } catch (error) {
                throw new Error(`Klarte ikke å lese DOCX-filen "${file.name}". Den kan være korrupt eller i et format som ikke støttes.`);
            }

        case 'text/plain':
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result as string);
                reader.onerror = () => reject(new Error(`Klarte ikke å lese tekstfilen "${file.name}".`));
                reader.readAsText(file);
            });

        default:
            throw new Error(`Filtypen "${file.type}" for filen "${file.name}" støttes ikke. Vennligst bruk PDF, DOCX, eller TXT.`);
    }
};


const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>('CONFIG');
    const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
    const [urls, setUrls] = useState<string[]>([]);
    const [inputType, setInputType] = useState<InputType>('file');
    const [options, setOptions] = useState<GenerationOptions>({
        platforms: [Platform.Instagram, Platform.Facebook],
        postFormat: PostFormat.Single,
        textLength: TextLength.Medium,
        includeVisuals: true,
        focusOnContentOnly: false,
        useGoogleSearch: false, // Default state for new option
    });
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<GenerationResult | null>(null);

    const handleFileChange = (files: FileList | null) => {
        if (files) {
            setUploadedFiles(Array.from(files));
            setError(null); // Clear error on new file selection
        }
    };

    const handleUrlsChange = (newUrls: string[]) => {
        setUrls(newUrls);
        if (newUrls.length > 0) {
            setError(null); // Clear error if a URL is added
        }
    };

    const handleGenerate = async () => {
        if (uploadedFiles.length === 0 && urls.length === 0) {
            setError("Vennligst last opp minst én fil eller legg til en lenke.");
            return;
        }
        if (options.platforms.length === 0) {
            setError("Vennligst velg minst én plattform.");
            return;
        }

        setError(null);
        setResult(null);
        setAppState('LOADING');

        try {
            const fileContents = await Promise.all(uploadedFiles.map(extractTextFromFile));
            const extractedText = fileContents.join('\n\n---\n\n');
            
            const generationResult = await generateSocialMediaPosts({ extractedText, urls }, options);
            setResult(generationResult);
            setAppState('CONFIG'); // Go directly to showing results
        } catch (err: any) {
            setError(err.message || "En ukjent feil oppstod under generering.");
            setAppState('CONFIG');
        }
    };
    
    const handleStartOver = () => {
        setAppState('CONFIG');
        setUploadedFiles([]);
        setUrls([]);
        setResult(null);
        setError(null);
        setInputType('file');
    };

    const hasSourceMaterial = uploadedFiles.length > 0 || urls.length > 0;

    return (
        <div className="bg-gray-50 min-h-screen font-sans text-brand-dark">
            <Header />
            <main className="container mx-auto px-4 md:px-8 py-8">
                <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-lg shadow-lg">
                    
                    {error && (
                        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md my-4" role="alert">
                            <p className="font-bold">Feil</p>
                            <p>{error}</p>
                        </div>
                    )}

                    {appState === 'LOADING' && <LoadingSpinner />}

                    {appState === 'CONFIG' && !result && (
                        <div className="space-y-8 animate-fade-in">
                            <div>
                                <h2 className="text-2xl font-bold mb-4 border-b pb-2">1. Legg til kildemateriale</h2>
                                <div className="flex border-b mb-4">
                                    <button 
                                        onClick={() => setInputType('file')}
                                        className={`py-2 px-4 font-semibold -mb-px ${inputType === 'file' ? 'border-b-2 border-brand-orange text-brand-orange' : 'text-brand-gray'}`}
                                    >
                                        Last opp fil(er)
                                    </button>
                                    <button 
                                        onClick={() => setInputType('url')}
                                        className={`py-2 px-4 font-semibold -mb-px ${inputType === 'url' ? 'border-b-2 border-brand-orange text-brand-orange' : 'text-brand-gray'}`}
                                    >
                                        Bruk lenke(r)
                                    </button>
                                </div>
                                
                                {inputType === 'file' ? (
                                    <>
                                        <p className="text-brand-gray mb-4">Last opp dokumenter i .txt, .pdf, eller .docx format. Innholdet blir analysert for å lage forslag.</p>
                                        <FileUpload onFileChange={handleFileChange} uploadedFiles={uploadedFiles} />
                                    </>
                                ) : (
                                    <>
                                        <p className="text-brand-gray mb-4">Lim inn én eller flere lenker til fagartikler eller nettsider. AI-en vil hente og analysere innholdet.</p>
                                        <UrlInput urls={urls} onUrlsChange={handleUrlsChange} />
                                    </>
                                )}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold mb-4 border-b pb-2">2. Velg innstillinger</h2>
                                <OptionsPanel options={options} setOptions={setOptions} />
                            </div>
                            <div className="text-center pt-4">
                                <button
                                    onClick={handleGenerate}
                                    disabled={!hasSourceMaterial || options.platforms.length === 0}
                                    className="bg-brand-orange text-white font-bold py-3 px-12 rounded-full text-lg hover:bg-orange-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg"
                                >
                                    Generer innhold
                                </button>
                            </div>
                        </div>
                    )}
                    
                    {appState === 'CONFIG' && result && (
                         <div className="animate-fade-in">
                            <div className="flex justify-between items-center mb-4 border-b pb-2">
                                <h2 className="text-2xl font-bold text-brand-dark">3. Resultater</h2>
                                <button onClick={handleStartOver} className="text-sm bg-gray-200 hover:bg-gray-300 text-brand-dark font-semibold py-2 px-4 rounded-lg transition-colors">
                                    Start på nytt
                                </button>
                            </div>
                            <p className="mb-6 text-brand-gray">Her er det ferdige innholdet. Du kan kopiere tekst og forslag til videre bruk.</p>
                            <ResultsDisplay result={result} />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default App;