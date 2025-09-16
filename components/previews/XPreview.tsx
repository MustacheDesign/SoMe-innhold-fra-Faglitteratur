import React from 'react';
import type { SocialMediaPost } from '../../types';
import { PreviewProfileHeader } from './PreviewProfileHeader';

export const XPreview: React.FC<{ post: SocialMediaPost }> = ({ post }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-4 font-sans max-w-md mx-auto">
        <PreviewProfileHeader handle="@stinesofies" />
        <div className="mt-3">
            <p className="text-gray-900 whitespace-pre-wrap">{post.text}</p>
        </div>
        {post.generatedImage && (
            <div className="mt-3 border rounded-2xl overflow-hidden">
                <img src={post.generatedImage} alt="Forhåndsvisning" className="w-full object-cover aspect-[1.91/1]" />
            </div>
        )}
        <div className="mt-4 pt-2 text-sm text-gray-500 flex justify-around">
            <span>💬 2</span>
            <span>🔁 7</span>
            <span>❤️ 22</span>
            <span>📈 1.1K</span>
        </div>
    </div>
);