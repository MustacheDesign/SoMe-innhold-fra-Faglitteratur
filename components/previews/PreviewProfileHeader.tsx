import React from 'react';

interface PreviewProfileHeaderProps {
    handle?: string;
    subtitle?: string;
}

export const PreviewProfileHeader: React.FC<PreviewProfileHeaderProps> = ({ handle, subtitle }) => (
    <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-brand-orange rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-2xl">S</span>
        </div>
        <div>
            <p className="font-bold text-gray-900">Stine Sofies Stiftelse</p>
            {handle && <p className="text-sm text-gray-500">{handle}</p>}
            {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
    </div>
);
