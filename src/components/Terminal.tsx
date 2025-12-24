import { ReactNode } from 'react';
import { Terminal as TerminalIcon, Minus, Square, X } from 'lucide-react';

interface TerminalProps {
  title?: string;
  children: ReactNode;
}

export function Terminal({ title = 'FileShare CLI', children }: TerminalProps) {
  return (
    <div className="w-full max-w-6xl mx-auto bg-gray-900 rounded-lg shadow-2xl overflow-hidden border border-gray-700">
      <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-green-400" />
          <span className="text-sm text-gray-300 font-mono">{title}</span>
        </div>
        <div className="flex gap-2">
          <button className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600"></button>
          <button className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600"></button>
          <button className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600"></button>
        </div>
      </div>
      <div className="p-6 font-mono text-sm">
        {children}
      </div>
    </div>
  );
}
