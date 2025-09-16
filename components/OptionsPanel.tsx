

import React from 'react';
import type { GenerationOptions } from '../types';
import { Platform, PostFormat, TextLength } from '../types';

interface OptionsPanelProps {
    options: GenerationOptions;
    setOptions: React.Dispatch<React.SetStateAction<GenerationOptions>>;
}

// Fix: Add explicit types to arrays created from enums to prevent TypeScript from inferring them as 'unknown[]'.
const platforms: Platform[] = Object.values(Platform);
const postFormats: PostFormat[] = Object.values(PostFormat);
const textLengths: TextLength[] = Object.values(TextLength);

export const OptionsPanel: React.FC<OptionsPanelProps> = ({ options, setOptions }) => {

    const handlePlatformChange = (platform: Platform) => {
        const newPlatforms = options.platforms.includes(platform)
            ? options.platforms.filter(p => p !== platform)
            : [...options.platforms, platform];
        setOptions({ ...options, platforms: newPlatforms });
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="font-bold text-lg mb-2">Plattformer</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                    {platforms.map(platform => (
                        <label key={platform} className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${options.platforms.includes(platform) ? 'bg-brand-orange border-brand-orange text-white' : 'bg-gray-100 border-gray-200 hover:border-brand-orange'}`}>
                            <input
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-brand-orange focus:ring-brand-orange"
                                checked={options.platforms.includes(platform)}
                                onChange={() => handlePlatformChange(platform)}
                                hidden
                            />
                            <span className="font-medium text-center w-full">{platform}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-bold text-lg mb-2">Format</h3>
                <div className="flex flex-col space-y-2">
                    {postFormats.map(format => (
                         <label key={format} className="flex items-center space-x-3 cursor-pointer">
                            <input
                                type="radio"
                                name="postFormat"
                                value={format}
                                checked={options.postFormat === format}
                                onChange={() => setOptions({ ...options, postFormat: format })}
                                className="h-4 w-4 border-gray-300 text-brand-orange focus:ring-brand-orange"
                            />
                            <span>{format}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-bold text-lg mb-2">Tekstlengde</h3>
                 <div className="flex flex-col space-y-2">
                    {textLengths.map(length => (
                         <label key={length} className="flex items-center space-x-3 cursor-pointer">
                            <input
                                type="radio"
                                name="textLength"
                                value={length}
                                checked={options.textLength === length}
                                onChange={() => setOptions({ ...options, textLength: length })}
                                className="h-4 w-4 border-gray-300 text-brand-orange focus:ring-brand-orange"
                            />
                            <span>{length}</span>
                        </label>
                    ))}
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
                <div>
                    <h3 className="font-bold text-lg mb-2">Strategi</h3>
                     <label className="flex items-center space-x-3 cursor-pointer">
                         <input
                            type="checkbox"
                            checked={options.useGoogleSearch}
                            onChange={e => setOptions({ ...options, useGoogleSearch: e.target.checked })}
                            className="h-4 w-4 rounded border-gray-300 text-brand-orange focus:ring-brand-orange"
                        />
                        <span>Bruk Google Søk for å finne de mest aktuelle vinklingene</span>
                    </label>
                </div>
                 <div>
                    <h3 className="font-bold text-lg mb-2">Visuelt</h3>
                    <label className="flex items-center space-x-3 cursor-pointer">
                         <input
                            type="checkbox"
                            checked={options.includeVisuals}
                            onChange={e => setOptions({ ...options, includeVisuals: e.target.checked })}
                            className="h-4 w-4 rounded border-gray-300 text-brand-orange focus:ring-brand-orange"
                        />
                        <span>Generer bilde/illustrasjon</span>
                    </label>
                </div>

                <div className="col-span-1 md:col-span-2">
                    <h3 className="font-bold text-lg mb-2">Fokus</h3>
                    <label className="flex items-center space-x-3 cursor-pointer">
                         <input
                            type="checkbox"
                            checked={options.focusOnContentOnly}
                            onChange={e => setOptions({ ...options, focusOnContentOnly: e.target.checked })}
                            className="h-4 w-4 rounded border-gray-300 text-brand-orange focus:ring-brand-orange"
                        />
                        <span>Fokuser kun på faglig innhold (ignorer stiftelse/forskere)</span>
                    </label>
                </div>
            </div>

        </div>
    );
};
