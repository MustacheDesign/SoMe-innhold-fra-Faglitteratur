import React from 'react';
import type { SocialMediaPost } from '../../types';
import { PreviewProfileHeader } from './PreviewProfileHeader';

export const LinkedInPreview: React.FC<{ post: SocialMediaPost }> = ({ post }) => (
    <div className="bg-white rounded-lg border border-gray-300 p-4 font-sans text-sm">
        <PreviewProfileHeader subtitle="Stine Sofies Stiftelse · Now" />
        <div className="mt-4">
            <p className="text-gray-900 whitespace-pre-wrap">{post.text}</p>
        </div>
        {post.generatedImage && (
            <div className="mt-4 border rounded-md overflow-hidden">
                <img src={post.generatedImage} alt="Forhåndsvisning" className="w-full object-cover" />
            </div>
        )}
         <div className="mt-3 pt-2 border-t text-xs text-gray-500 font-semibold flex justify-around">
            <span>👍 Like</span>
            <span>💬 Comment</span>
            <span>🔁 Repost</span>
            <span>✈ Send</span>
        </div>
    </div>
);