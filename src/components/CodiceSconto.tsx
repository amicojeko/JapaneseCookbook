import React, {useRef, useState} from 'react';
import styles from './CodiceSconto.module.css';

interface Props {
  /** Il codice da digitare al checkout (es. "JEKO10"). */
  code: string;
  /** Link al negozio: se è un link /discount/ il codice si applica da solo. */
  href: string;
  /** Testo del bottone (default: "Vai al negozio"). */
  label?: string;
  /** Condizioni brevi (ordine minimo, ecc.). */
  note?: string;
}

/**
 * Riquadro "biglietto" con un codice sconto, un bottone per copiarlo e il
 * link al negozio. Il link è marcato rel="sponsored" (codici personali /
 * link tracciati, come chiede Google per i link promozionali).
 */
export default function CodiceSconto({
  code,
  href,
  label = 'Vai al negozio',
  note,
}: Props): React.ReactElement {
  // 'copied' = negli appunti; 'selected' = appunti negati, codice selezionato
  // a mano perché l'utente lo copi con Ctrl+C / ⌘C.
  const [status, setStatus] = useState<'idle' | 'copied' | 'selected'>('idle');
  const codeRef = useRef<HTMLElement>(null);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(code);
      ok = true;
    } catch {
      // Clipboard API negata (permessi, webview): fallback con una textarea
      // temporanea + execCommand, ancora supportato da tutti i browser.
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      document.body.removeChild(ta);
    }
    if (!ok && codeRef.current) {
      const range = document.createRange();
      range.selectNodeContents(codeRef.current);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
    setStatus(ok ? 'copied' : 'selected');
    window.setTimeout(() => setStatus('idle'), ok ? 2000 : 4000);
  };

  const buttonText =
    status === 'copied'
      ? 'Copiato ✓'
      : status === 'selected'
        ? 'Premi Ctrl+C'
        : 'Copia codice';

  return (
    <div className={styles.ticket}>
      <div className={styles.codeWrap}>
        <span className={styles.kicker}>Codice</span>
        <code ref={codeRef} className={styles.code}>{code}</code>
        {note && <span className={styles.note}>{note}</span>}
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.copy} onClick={copy}>
          {buttonText}
        </button>
        <a
          className={styles.go}
          href={href}
          target="_blank"
          rel="sponsored noopener noreferrer">
          {label} →
        </a>
      </div>
      <span className={styles.live} aria-live="polite">
        {status === 'copied' ? `Codice ${code} copiato negli appunti` : ''}
        {status === 'selected' ? `Codice ${code} selezionato: premi Ctrl+C per copiarlo` : ''}
      </span>
    </div>
  );
}
