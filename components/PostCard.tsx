import React from 'react';
import type { SocialMediaPost } from '../types';
import { Icon } from './Icon';
import { PreviewModal } from './PreviewModal';

export const PostCard: React.FC<{ post: SocialMediaPost }> = ({ post }) => {
    const [isCopied, setIsCopied] = React.useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = React.useState(false);

    const handleCopy = () => {
        const textToCopy = post.text;
        navigator.clipboard.writeText(textToCopy);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <Icon platform={post.platform} />
                    <h4 className="font-bold text-lg text-brand-dark">{post.platform}</h4>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setIsPreviewOpen(true)}
                        className="text-sm bg-gray-200 hover:bg-gray-300 text-brand-dark font-semibold py-1 px-3 rounded-lg transition-colors"
                        disabled={!post.generatedImage}
                        title={!post.generatedImage ? "Forhåndsvisning kun tilgjengelig med bilde" : "Vis forhåndsvisning"}
                    >
                        Forhåndsvis
                    </button>
                    <button
                        onClick={handleCopy}
                        className="text-sm bg-brand-orange hover:bg-orange-600 text-white font-semibold py-1 px-3 rounded-lg transition-colors"
                    >
                        {isCopied ? 'Kopiert!' : 'Kopier tekst'}
                    </button>
                </div>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                    <div>
                        <h5 className="font-semibold text-brand-gray mb-1">Tekstforslag</h5>
                        <p className="text-brand-dark whitespace-pre-wrap bg-gray-50 p-3 rounded-md">{post.text}</p>
                    </div>
                </div>
                <div className="space-y-4">
                    <h5 className="font-semibold text-brand-gray mb-1">Visuelt forslag</h5>
                    {post.generatedImage ? (
                         <img src={post.generatedImage} alt="Generert bilde for posten" className="rounded-md border object-cover w-full aspect-square" />
                    ) : (
                        <div className="bg-gray-50 p-3 rounded-md aspect-square flex flex-col items-center justify-center text-center">
                             <p className="text-brand-dark">{post.visualSuggestion || "Ingen visuelt forslag generert."}</p>
                        </div>
                    )}
                </div>
            </div>
            {post.generatedImage && (
                 <PreviewModal isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} post={post} />
            )}
        </div>
    );
};