import React from 'react';
import type { GenerationResult } from '../types';
import { PostCard } from './PostCard';

interface ResultsDisplayProps {
    result: GenerationResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-xl font-bold mb-2 text-brand-dark">Oppsummering av innhold</h3>
                <p className="text-brand-dark bg-brand-light p-4 rounded-md">{result.summary}</p>
            </div>

            {result.searchSources && result.searchSources.length > 0 && (
                <div>
                    <h3 className="text-lg font-bold mb-2 text-brand-dark">Kilder brukt for relevansanalyse:</h3>
                    <div className="bg-gray-100 p-3 rounded-md text-sm space-y-1">
                        {result.searchSources.map((source, index) => (
                            <div key={index}>
                                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline">
                                    {source.title || source.uri}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div>
                <h3 className="text-xl font-bold mb-4 text-brand-dark">Forslag til poster</h3>
                <div className="space-y-6">
                    {result.posts.map((post, index) => (
                        <PostCard key={`${post.platform}-${index}`} post={post} />
                    ))}
                </div>
            </div>
        </div>
    );
};
