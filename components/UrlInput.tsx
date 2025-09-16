import React, { useState } from 'react';

interface UrlInputProps {
    urls: string[];
    onUrlsChange: (urls: string[]) => void;
}

export const UrlInput: React.FC<UrlInputProps> = ({ urls, onUrlsChange }) => {
    const [currentUrl, setCurrentUrl] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleAddUrl = () => {
        setError(null);
        if (!currentUrl.trim()) {
            setError("Lenken kan ikke være tom.");
            return;
        }
        try {
            // Basic URL validation
            new URL(currentUrl);
        } catch (_) {
            setError("Vennligst skriv inn en gyldig lenke (f.eks. https://example.com).");
            return;
        }

        if (urls.includes(currentUrl)) {
            setError("Denne lenken er allerede lagt til.");
            return;
        }

        onUrlsChange([...urls, currentUrl]);
        setCurrentUrl('');
    };

    const handleRemoveUrl = (urlToRemove: string) => {
        onUrlsChange(urls.filter(url => url !== urlToRemove));
    };

    return (
        <div>
            <div className="flex gap-2">
                <input
                    type="url"
                    value={currentUrl}
                    onChange={(e) => setCurrentUrl(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddUrl(); } }}
                    placeholder="https://..."
                    className="flex-grow p-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
                    aria-label="URL input"
                />
                <button
                    type="button"
                    onClick={handleAddUrl}
                    className="bg-brand-orange text-white font-semibold py-2 px-4 rounded-md hover:bg-orange-600 transition-colors"
                >
                    Legg til
                </button>
            </div>
            {error && <p className="text-red-600 text-sm mt-1" role="alert">{error}</p>}
            {urls.length > 0 && (
                <div className="mt-4">
                    <h4 className="font-semibold">Tillagte lenker:</h4>
                    <ul className="list-disc list-inside text-brand-gray space-y-1 mt-2">
                        {urls.map(url => (
                            <li key={url} className="flex items-center justify-between">
                                <a href={url} target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline truncate" title={url}>{url}</a>
                                <button onClick={() => handleRemoveUrl(url)} className="text-red-500 hover:text-red-700 ml-2 text-sm font-bold" aria-label={`Fjern ${url}`}>
                                    &times;
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};