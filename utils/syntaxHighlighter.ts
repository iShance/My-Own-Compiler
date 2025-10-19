import { Language } from '../types';

const KEYWORDS: Record<Language, string[]> = {
  [Language.PYTHON]: [
    'def', 'class', 'if', 'else', 'elif', 'for', 'while', 'return', 'import', 'from',
    'and', 'or', 'not', 'in', 'is', 'True', 'False', 'None', 'try', 'except', 'finally',
    'with', 'as', 'lambda', 'global', 'nonlocal', 'pass', 'break', 'continue', 'yield'
  ],
  [Language.CPP]: [
    '#include', '#define', 'int', 'double', 'float', 'char', 'string', 'bool', 'void',
    'class', 'struct', 'enum', 'union', 'public', 'private', 'protected', 'virtual',
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue',
    'return', 'const', 'static', 'using', 'namespace', 'std', 'cout', 'cin', 'endl'
  ],
  [Language.CSHARP]: [
    'using', 'System', 'namespace', 'class', 'struct', 'interface', 'enum', 'public', 'private',
    'protected', 'internal', 'static', 'void', 'string', 'int', 'double', 'float', 'bool',
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue',
    'return', 'try', 'catch', 'finally', 'throw', 'new', 'get', 'set', 'var', 'const'
  ],
};

const escapeHtml = (text: string): string => {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
};

export const highlightCode = (code: string, language: Language): string => {
  if (!code) {
    return '';
  }

  const commentRegex = language === Language.PYTHON ? /(#.*)/ : /(\/\/.*)/;
  const combinedRegex = new RegExp(`(".*?"|'.*?'|${commentRegex.source})`, 'g');

  const parts = code.split(combinedRegex).filter(part => part);

  return parts.map(part => {
    if (part.startsWith('"') || part.startsWith("'")) {
      return `<span class="text-green-400">${escapeHtml(part)}</span>`;
    }
    if ((language === Language.PYTHON && part.startsWith('#')) || (language !== Language.PYTHON && part.startsWith('//'))) {
      return `<span class="text-gray-500">${escapeHtml(part)}</span>`;
    }

    const keywordRegex = new RegExp(`\\b(${KEYWORDS[language].join('|')})\\b`, 'g');
    const numberRegex = /\b(\d+)\b/g;

    let highlightedPart = escapeHtml(part);
    highlightedPart = highlightedPart.replace(keywordRegex, `<span class="text-blue-400 font-semibold">$1</span>`);
    highlightedPart = highlightedPart.replace(numberRegex, `<span class="text-purple-400">$1</span>`);
    
    return highlightedPart;
  }).join('');
};
