import React from 'react';
import type { SocialMediaPost } from '../../types';
import { PreviewProfileHeader } from './PreviewProfileHeader';

export const InstagramPreview: React.FC<{ post: SocialMediaPost }> = ({ post }) => (
    <div className="bg-white rounded-lg border border-gray-300 max-w-md mx-auto font-sans">
        <div className="p-3 border-b">
            <PreviewProfileHeader />
        </div>
        {post.generatedImage && (
            <img src={post.generatedImage} alt="Forhåndsvisning" className="w-full object-cover aspect-square" />
        )}
        <div className="p-3">
             <div className="flex gap-4 mb-2">
                {/* Icons */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </div>
            <p className="text-sm">
                <span className="font-bold">stinesofiesstiftelse</span>
                <span className="whitespace-pre-wrap"> {post.text}</span>
            </p>
        </div>
    </div>
);