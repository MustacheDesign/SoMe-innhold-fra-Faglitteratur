import React from 'react';
import type { SocialMediaPost } from '../../types';

export const TikTokPreview: React.FC<{ post: SocialMediaPost }> = ({ post }) => (
    <div className="bg-black rounded-xl border-4 border-gray-800 aspect-[9/16] w-full max-w-[250px] mx-auto p-4 flex flex-col justify-end relative overflow-hidden">
        {post.generatedImage ? (
            <img src={post.generatedImage} alt="Forhåndsvisning" className="absolute inset-0 w-full h-full object-cover opacity-80" />
        ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-brand-orange to-orange-400"></div>
        )}

        <div className="relative text-white z-10">
            <p className="font-bold">@stinesofiesstiftelse</p>
            <p className="text-sm mt-1 whitespace-pre-wrap">{post.text}</p>
        </div>
        
        {/* Side Icons */}
        <div className="absolute right-2 bottom-4 z-10 flex flex-col items-center space-y-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border-2 border-black">
                 <span className="text-black font-bold text-lg">S</span>
            </div>
            {/* Like */}
            <div className="text-center text-white"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg><span className="text-xs">1337</span></div>
             {/* Comment */}
            <div className="text-center text-white"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="white"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg><span className="text-xs">42</span></div>
             {/* Share */}
            <div className="text-center text-white"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="white"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"></path></svg><span className="text-xs">99</span></div>
        </div>

    </div>
);