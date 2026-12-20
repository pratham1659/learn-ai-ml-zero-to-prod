import { BookOpen, ExternalLink } from 'lucide-react';
import type { DocLink } from '../types/rag';

interface DocLinksBarProps {
  links: DocLink[];
}

export function DocLinksBar({ links }: DocLinksBarProps) {
  if (links.length === 0) return null;

  return (
    <section className="rag-docs-bar" aria-label="Official documentation links">
      <span className="rag-docs-bar__label">
        <BookOpen size={13} aria-hidden="true" />
        Official Docs
      </span>
      <div className="rag-docs-bar__list">
        {links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rag-doc-pill"
          >
            <span className="rag-doc-pill__src">{link.source}</span>
            <span>{link.label}</span>
            <ExternalLink size={11} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
