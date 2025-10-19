import React from 'react';

interface OutputConsoleProps {
  output: string;
  isLoading: boolean;
  onClear: () => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-gray-400">
        <svg className="animate-spin h-10 w-10 text-accent" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-lg">Compiling and Running...</p>
    </div>
);


const OutputConsole: React.FC<OutputConsoleProps> = ({ output, isLoading, onClear }) => {
  return (
    <div className="flex flex-col h-full bg-console-bg rounded-lg shadow-2xl">
      <div className="flex-shrink-0 p-3 bg-gray-800 rounded-t-lg border-b border-gray-700 flex justify-between items-center">
        <h2 className="text-md font-semibold text-gray-200">Shell</h2>
        <button onClick={onClear} title="Clear Shell" className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
        </button>
      </div>
      <div className="flex-grow p-4 overflow-auto">
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <pre className="text-gray-300 font-mono text-base whitespace-pre-wrap break-words">
            {output || <span className="text-gray-500">The output of your code will be displayed here.</span>}
          </pre>
        )}
      </div>
    </div>
  );
};

export default OutputConsole;