import React from 'react';
import { SocialMediaPost, Platform } from '../types';
import { InstagramPreview } from './previews/InstagramPreview';
import { FacebookPreview } from './previews/FacebookPreview';
import { LinkedInPreview } from './previews/LinkedInPreview';
import { XPreview } from './previews/XPreview';
import { TikTokPreview } from './previews/TikTokPreview';

interface PreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    post: SocialMediaPost;
}

const platformMap: Record<Platform, React.FC<{ post: SocialMediaPost }>> = {
    [Platform.Instagram]: InstagramPreview,
    [Platform.Facebook]: FacebookPreview,
    [Platform.LinkedIn]: LinkedInPreview,
    [Platform.X]: XPreview,
    [Platform.TikTok]: TikTokPreview,
};

export const PreviewModal: React.FC<PreviewModalProps> = ({ isOpen, onClose, post }) => {
    if (!isOpen) return null;

    const PreviewComponent = platformMap[post.platform];

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fade-in"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-lg shadow-2xl w-full max-w-lg relative"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
            >
                <button
                    onClick={onClose}
                    className="absolute -top-3 -right-3 bg-white rounded-full p-1 shadow-lg text-gray-700 hover:bg-gray-200"
                    aria-label="Lukk forhåndsvisning"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                
                <div className="p-4 md:p-6">
                   <h3 className="text-lg font-bold mb-4 text-brand-dark">Forhåndsvisning: {post.platform}</h3>
                   <div className="bg-gray-100 p-4 rounded-lg border">
                        {PreviewComponent ? <PreviewComponent post={post} /> : <p>Forhåndsvisning er ikke tilgjengelig for denne platformen.</p>}
                   </div>
                </div>
            </div>
        </div>
    );
};
