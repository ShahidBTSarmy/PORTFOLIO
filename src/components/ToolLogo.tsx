import React, { useState } from 'react';

interface ToolLogoProps {
  id: string;
  name: string;
}

const DOMAIN_MAP: Record<string, string> = {
  chatgpt: 'chatgpt.com',
  gemini: 'gemini.google.com',
  claude: 'claude.ai',
  antigravity: 'antigravity.google',
  'google-stitch': 'stitch.withgoogle.com',
  canva: 'canva.com',
  pinterest: 'pinterest.com',
  concepts: 'concepts.app',
  'power-bi': 'app.powerbi.com',
  notion: 'notion.so',
  'ms-office': 'office.com',
};

export const ToolLogo: React.FC<ToolLogoProps> = ({ id, name }) => {
  const [failed, setFailed] = useState(false);
  const domain = DOMAIN_MAP[id];

  if (id === 'power-bi' || failed || !domain) {
    // Crisp official-style Power BI bars (also acts as fallback)
    return (
      <svg viewBox="0 0 24 24" className="h-11 w-11">
        <rect x="3.5" y="13" width="4.5" height="8" rx="1.2" fill="#d97706" />
        <rect x="9.75" y="8" width="4.5" height="13" rx="1.2" fill="#f59e0b" />
        <rect x="16" y="3" width="4.5" height="18" rx="1.2" fill="#fde047" />
      </svg>
    );
  }

  return (
    <img
      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
      alt={`${name} logo`}
      onError={() => setFailed(true)}
      className="h-11 w-11 rounded-xl object-contain"
      loading="lazy"
    />
  );
};
