import { useState } from 'react';
import { Copy, Eye, Code } from 'lucide-react';
import type { HeroSection } from '../types';

interface HeroCardProps {
  hero: HeroSection;
}

export function HeroCard({ hero }: HeroCardProps) {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(hero.html_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-lg text-gray-900">{hero.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{hero.description}</p>
          </div>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
            {hero.category}
          </span>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition text-sm"
          >
            {showPreview ? <Code size={16} /> : <Eye size={16} />}
            {showPreview ? 'Show Code' : 'Preview'}
          </button>
          <button
            onClick={copyCode}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm"
          >
            <Copy size={16} />
            {copied ? 'Copied!' : 'Copy HTML'}
          </button>
        </div>

        {showPreview ? (
          <div className="mt-4 border rounded-lg overflow-hidden">
            <div className="h-64 overflow-auto">
              <div dangerouslySetInnerHTML={{ __html: hero.html_code }} />
            </div>
          </div>
        ) : (
          <div className="mt-4 bg-gray-50 rounded-lg p-4">
            <pre className="text-xs text-gray-700 overflow-auto max-h-48">
              <code>{hero.html_code}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
