import React from 'react';
import type { GenerationResult } from '../types';
import { PostCard } from './PostCard';

interface ReviewStepProps {
    content: GenerationResult;
    onApprove: () => void;
    onReject: () => void;
}

export const ReviewStep: React.FC<ReviewStepProps> = ({ content, onApprove, onReject }) => {
    return (
        <section className="bg-yellow-50 border-2 border-yellow-300 p-6 rounded-lg shadow-md mt-8 animate-fade-in">
            <h2 className="text-2xl font-bold mb-4 text-brand-dark border-b pb-2">3. Faktasjekk og godkjenning</h2>
            <p className="text-brand-gray mb-4">
                Se over forslagene under. Sjekk at innholdet er faglig korrekt og reflekterer kildematerialet på en god måte før du går videre.
            </p>

            <div className="space-y-8 mb-6">
                <div>
                    <h3 className="text-xl font-bold mb-2 text-brand-dark">Oppsummering av innhold</h3>
                    <p className="text-brand-dark bg-white p-4 rounded-md border">{content.summary}</p>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-4 text-brand-dark">Forslag til poster</h3>
                    <div className="space-y-6">
                        {content.posts.map((post, index) => (
                            <PostCard key={`${post.platform}-${index}`} post={post} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 border-t pt-6">
                 <button
                    onClick={onApprove}
                    className="bg-green-600 text-white font-bold py-3 px-12 rounded-full text-lg hover:bg-green-700 transition-colors shadow-lg w-full sm:w-auto"
                >
                    Godkjenn
                </button>
                 <button
                    onClick={onReject}
                    className="bg-red-600 text-white font-bold py-3 px-12 rounded-full text-lg hover:bg-red-700 transition-colors shadow-lg w-full sm:w-auto"
                >
                    Avvis og prøv igjen
                </button>
            </div>
        </section>
    );
};