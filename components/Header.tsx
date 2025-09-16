import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="bg-brand-peach shadow-md">
            <div className="container mx-auto px-4 md:px-8 py-4 flex flex-col items-center gap-2">
                 <div>
                    <img 
                        src="https://d1713zmupob0gt.cloudfront.net/wp-content/uploads/2023/05/16082317/StineSofiesStiftelse_Logo.svg" 
                        alt="Stine Sofies Stiftelse Logo"
                        className="w-48 h-auto"
                    />
                 </div>
                <h1 className="text-lg md:text-xl font-semibold text-brand-dark text-center">
                    SoMe-innhold fra Faglitteratur
                </h1>
            </div>
        </header>
    );
};