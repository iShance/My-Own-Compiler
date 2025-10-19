import React, { useRef, useState, useEffect } from 'react';
import { Language } from '../types';
import { FILE_NAMES } from '../constants';
import { highlightCode } from '../utils/syntaxHighlighter';

interface EditorProps {
  code: string;
  onCodeChange: (newCode: string) => void;
  stdin: string;
  onStdinChange: (newStdin: string) => void;
  selectedLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const Editor: React.FC<EditorProps> = ({
  code,
  onCodeChange,
  stdin,
  onStdinChange,
  selectedLanguage,
  onLanguageChange,
}) => {
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const highlighterRef = useRef<HTMLPreElement>(null);
  const [highlightedCode, setHighlightedCode] = useState('');

  useEffect(() => {
    setHighlightedCode(highlightCode(code, selectedLanguage));
  }, [code, selectedLanguage]);

  const handleScroll = () => {
    if (highlighterRef.current && editorRef.current) {
      highlighterRef.current.scrollTop = editorRef.current.scrollTop;
      highlighterRef.current.scrollLeft = editorRef.current.scrollLeft;
    }
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onCodeChange(e.target.value);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const { selectionStart, selectionEnd, value } = e.currentTarget;
      const newCode = value.substring(0, selectionStart) + '  ' + value.substring(selectionEnd);
      
      onCodeChange(newCode);

      setTimeout(() => {
        if(editorRef.current) {
          editorRef.current.selectionStart = editorRef.current.selectionEnd = selectionStart + 2;
        }
      }, 0);
    }
  };

  return (
    <div className="flex flex-col h-full bg-console-bg rounded-lg shadow-2xl overflow-hidden">
      <div className="flex-shrink-0 bg-gray-800 rounded-t-lg border-b border-gray-700">
        <div className="flex items-center">
          {Object.values(Language).map((lang) => (
            <button
              key={lang}
              onClick={() => onLanguageChange(lang)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                selectedLanguage === lang
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              } first:rounded-tl-lg`}
            >
              {FILE_NAMES[lang]}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-grow flex flex-col relative">
        <div className="flex-grow relative font-mono text-base">
          <textarea
            ref={editorRef}
            value={code}
            onChange={handleCodeChange}
            onKeyDown={handleKeyDown}
            onScroll={handleScroll}
            spellCheck="false"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            className="absolute top-0 left-0 w-full h-full p-4 bg-transparent text-transparent caret-white resize-none outline-none leading-relaxed tracking-wide"
            style={{ tabSize: 2, MozTabSize: 2 }}
          />
          <pre
            ref={highlighterRef}
            className="absolute top-0 left-0 w-full h-full p-4 text-gray-300 pointer-events-none overflow-auto leading-relaxed tracking-wide"
            aria-hidden="true"
          >
            <code dangerouslySetInnerHTML={{ __html: highlightedCode + '<br />' }} />
          </pre>
        </div>
        <div className="flex-shrink-0 h-1/3 flex flex-col border-t border-gray-700">
          <div className="p-2 bg-gray-800 border-b border-gray-700">
            <h3 className="text-sm font-semibold text-gray-200">Standard Input (stdin)</h3>
          </div>
          <textarea
            value={stdin}
            onChange={(e) => onStdinChange(e.target.value)}
            placeholder="Enter input for your program here..."
            className="w-full h-full p-4 bg-console-bg text-gray-300 font-mono resize-none outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default Editor;
