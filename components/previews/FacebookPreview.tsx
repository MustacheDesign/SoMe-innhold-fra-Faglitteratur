import React from 'react';
import type { SocialMediaPost } from '../../types';
import { PreviewProfileHeader } from './PreviewProfileHeader';

export const FacebookPreview: React.FC<{ post: SocialMediaPost }> = ({ post }) => (
    <div className="bg-white rounded-lg border border-gray-300 p-4 font-sans">
        <PreviewProfileHeader subtitle="Just now · 🌐" />
        <div className="mt-4">
            <p className="text-gray-800 whitespace-pre-wrap text-[15px]">{post.text}</p>
        </div>
        {post.generatedImage && (
            <div className="mt-4 -mx-4">
                <img src={post.generatedImage} alt="Forhåndsvisning" className="w-full object-cover" />
            </div>
        )}
         <div className="mt-2 pt-2 border-t text-sm text-gray-500 font-medium flex justify-around">
            <span>👍 Like</span>
            <span>💬 Comment</span>
            <span>🔗 Share</span>
        </div>
    </div>
);