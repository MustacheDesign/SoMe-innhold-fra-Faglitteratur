import React, { useState, useCallback } from 'react';

interface FileUploadProps {
    onFileChange: (files: FileList | null) => void;
    uploadedFiles: File[];
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileChange, uploadedFiles }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    
    const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFileChange(e.dataTransfer.files);
        }
    }, [onFileChange]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        onFileChange(e.target.files);
    };

    return (
        <div>
            <label
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={`flex justify-center w-full h-32 px-4 transition bg-white border-2 border-brand-gray border-dashed rounded-md appearance-none cursor-pointer hover:border-brand-orange focus:outline-none ${isDragging ? 'border-brand-orange' : ''}`}
            >
                <span className="flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-brand-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <span className="font-medium text-brand-gray">
                        Dra og slipp dokumenter her, eller{' '}
                        <span className="text-brand-orange underline">klikk for å velge</span>
                    </span>
                </span>
                <input type="file" name="file_upload" className="hidden" accept=".pdf,.txt,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" multiple onChange={handleFileSelect} />
            </label>
            {uploadedFiles.length > 0 && (
                <div className="mt-4">
                    <h4 className="font-semibold">Valgte filer:</h4>
                    <ul className="list-disc list-inside text-brand-gray">
                        {uploadedFiles.map(file => (
                            <li key={file.name}>{file.name}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};