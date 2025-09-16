import React from 'react';

export const LoadingSpinner: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center p-8 space-y-4 animate-fade-in">
            <div className="w-16 h-16 border-4 border-brand-orange border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="text-lg font-semibold text-brand-dark">Genererer innhold...</p>
            <p className="text-brand-gray text-center max-w-md">
                AI-en analyserer kildematerialet og lager skreddersydde forslag. Dette kan ta et lite øyeblikk.
            </p>
        </div>
    );
};
