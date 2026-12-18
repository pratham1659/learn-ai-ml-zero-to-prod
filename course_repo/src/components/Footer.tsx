import { Heart, Terminal } from 'lucide-react';
import { APP_VERSION } from '../data/courses';

export function Footer() {
  return (
    <footer className="hub-footer">
      <span className="hub-footer__brand">
        <Terminal size={13} className="hub-footer__icon" aria-hidden="true" />
        <strong>Learn AI/ML</strong>
        <span className="version-tag">{APP_VERSION}</span>
      </span>

      <span className="hub-footer__credit">
        Made with{' '}
        <Heart
          size={12}
          fill="var(--accent)"
          color="var(--accent)"
          className="hub-footer__heart"
          aria-label="love"
        />{' '}
        by <strong>Pratham Kumar</strong>
      </span>
    </footer>
  );
}
