import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import Editor from './components/Editor';
import OutputConsole from './components/OutputConsole';
import { Language } from './types';
import { DEFAULT_CODE } from './constants';
import { runCode } from './services/compilerService';

const App: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(Language.PYTHON);
  const [code, setCode] = useState<string>(DEFAULT_CODE[selectedLanguage]);
  const [stdin, setStdin] = useState<string>('');
  const [output, setOutput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  const [leftPanelWidth, setLeftPanelWidth] = useState(60);
  const isResizing = useRef(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    isResizing.current = true;
    document.body.style.cursor = 'col-resize';
  };

  const handleMouseUp = useCallback(() => {
    isResizing.current = false;
    document.body.style.cursor = 'default';
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizing.current) return;
    const newLeftWidth = (e.clientX / window.innerWidth) * 100;
    if (newLeftWidth > 20 && newLeftWidth < 80) {
      setLeftPanelWidth(newLeftWidth);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  useEffect(() => {
    setCode(DEFAULT_CODE[selectedLanguage]);
    setOutput('');
    setStdin('');
  }, [selectedLanguage]);

  const handleLanguageChange = (language: Language) => {
    setSelectedLanguage(language);
  };

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
  };
  
  const handleStdinChange = (newStdin: string) => {
    setStdin(newStdin);
  };
  
  const handleClearOutput = () => {
      setOutput('');
  }

  const handleRun = useCallback(async () => {
    if (!code.trim()) {
        setOutput("Please enter some code to run.");
        return;
    }
    setIsLoading(true);
    setOutput('');
    try {
      const result = await runCode(selectedLanguage, code, stdin);
      setOutput(result);
    } catch (error) {
      setOutput('An unexpected error occurred.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, [code, selectedLanguage, stdin]);

  return (
    <div className="flex flex-col h-screen bg-gray-900 overflow-hidden">
      <Header
        onRun={handleRun}
        isLoading={isLoading}
      />
      <main className="flex-grow flex flex-row overflow-hidden" onMouseUp={handleMouseUp}>
        <div style={{ width: `${leftPanelWidth}%` }} className="h-full p-4 pr-2 flex flex-col">
            <Editor
                code={code}
                onCodeChange={handleCodeChange}
                stdin={stdin}
                onStdinChange={handleStdinChange}
                selectedLanguage={selectedLanguage}
                onLanguageChange={handleLanguageChange}
            />
        </div>
        
        <div 
            className="w-2 cursor-col-resize hover:bg-primary transition-colors flex-shrink-0"
            onMouseDown={handleMouseDown}
        />

        <div style={{ width: `${100 - leftPanelWidth}%` }} className="h-full p-4 pl-2 flex flex-col">
            <OutputConsole 
                output={output} 
                isLoading={isLoading}
                onClear={handleClearOutput} 
            />
        </div>
      </main>
    </div>
  );
};

export default App;