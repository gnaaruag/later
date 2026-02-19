import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export default function TextArea({ label, error, className = '', ...props }: TextAreaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-bold mb-2 text-text-primary lowercase">
          {label}
        </label>
      )}
      <textarea
        className={`w-full min-h-[100px] resize-y px-4 py-3 text-base font-semibold rounded-[10px] border-[2.5px] border-border-color bg-white focus:border-primary-pink focus:shadow-[5px_5px_0_var(--primary-teal)] focus:outline-none transition-all ${error ? 'border-red-500' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p className="text-red-500 text-xs font-semibold mt-1 lowercase">{error}</p>
      )}
    </div>
  );
}
