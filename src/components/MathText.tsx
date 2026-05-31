import { useMemo } from 'react';

// ────────────────────────────────────────────
// Lightweight LaTeX → HTML renderer
// Handles common high-school math/physics notation
// without any external dependency (no KaTeX needed)
// ────────────────────────────────────────────

const GREEK_LOWER: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
  zeta: 'ζ', eta: 'η', theta: 'θ', iota: 'ι', kappa: 'κ',
  lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π',
  rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ',
  chi: 'χ', psi: 'ψ', omega: 'ω',
};

const GREEK_UPPER: Record<string, string> = {
  Alpha: 'Α', Beta: 'Β', Gamma: 'Γ', Delta: 'Δ', Epsilon: 'Ε',
  Zeta: 'Ζ', Eta: 'Η', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ',
  Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
};

const SYMBOLS: Record<string, string> = {
  cdot: '·', times: '×', div: '÷', pm: '±', mp: '∓',
  leq: '≤', le: '≤', geq: '≥', ge: '≥',
  neq: '≠', ne: '≠', approx: '≈', equiv: '≡', sim: '∼',
  infty: '∞', partial: '∂', nabla: '∇',
  to: '→', rightarrow: '→', leftarrow: '←',
  Rightarrow: '⇒', Leftarrow: '⇐',
  forall: '∀', exists: '∃',
  in: '∈', notin: '∉', subset: '⊂', supset: '⊃',
  cup: '∪', cap: '∩',
  sum: 'Σ', prod: 'Π', int: '∫',
  angle: '∠', degree: '°',
  therefore: '∴', because: '∵',
  perp: '⊥', parallel: '∥',
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function latexToHtml(latex: string): string {
  let html = escapeHtml(latex);

  // \frac{a}{b} → styled fraction
  html = html.replace(
    /\\frac\{([^}]*)\}\{([^}]*)\}/g,
    '<span class="math-frac"><span class="math-num">$1</span><span class="math-den">$2</span></span>'
  );

  // \sqrt{x} → √ with overline
  html = html.replace(
    /\\sqrt\{([^}]*)\}/g,
    '<span class="math-sqrt">√<span class="math-sqrt-inner">$1</span></span>'
  );
  html = html.replace(/\\sqrt(\w)/g, '√$1');

  // \overline{x}
  html = html.replace(
    /\\overline\{([^}]*)\}/g,
    '<span style="text-decoration:overline">$1</span>'
  );

  // \vec{x}
  html = html.replace(/\\vec\{([^}]*)\}/g, '$1\u20D7');

  // \text{...} → plain text
  html = html.replace(/\\text\{([^}]*)\}/g, '<span class="math-text-inner">$1</span>');

  // ^{...} superscript  (process before single-char version)
  html = html.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>');
  // ^x single character superscript
  html = html.replace(/\^([A-Za-z0-9])/g, '<sup>$1</sup>');

  // _{...} subscript
  html = html.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
  // _x single character subscript
  html = html.replace(/_([A-Za-z0-9])/g, '<sub>$1</sub>');

  // Greek uppercase (process before lowercase to avoid partial matches)
  for (const [cmd, symbol] of Object.entries(GREEK_UPPER)) {
    html = html.replace(new RegExp(`\\\\${cmd}\\b`, 'g'), symbol);
  }

  // Greek lowercase
  for (const [cmd, symbol] of Object.entries(GREEK_LOWER)) {
    html = html.replace(new RegExp(`\\\\${cmd}\\b`, 'g'), symbol);
  }

  // Symbols & operators
  for (const [cmd, symbol] of Object.entries(SYMBOLS)) {
    html = html.replace(new RegExp(`\\\\${cmd}\\b`, 'g'), symbol);
  }

  // Spacing commands
  html = html.replace(/\\[,;!]/g, ' ');
  html = html.replace(/\\quad\b/g, '\u2003');
  html = html.replace(/\\qquad\b/g, '\u2003\u2003');

  // \left and \right delimiters (remove silently)
  html = html.replace(/\\(?:left|right)\b/g, '');

  return html;
}

/** Check if a string contains LaTeX-like commands */
const HAS_LATEX = /\\(?:cdot|times|frac|sqrt|alpha|beta|gamma|delta|theta|pi|sigma|omega|Delta|Sigma|pm|mp|leq|geq|neq|infty|partial|to|rightarrow|leftarrow|vec|overline|text|sum|int|prod|angle|degree|perp|parallel|div|approx|equiv)\b|\^\{|_\{|\^[0-9]/;

// ────────────────────────────────────────────
// React component
// ────────────────────────────────────────────

interface MathTextProps {
  children: string;
  className?: string;
}

export default function MathText({ children, className = '' }: MathTextProps) {
  const rendered = useMemo(() => {
    const text = children;

    // Split by standard math delimiters:  $$...$$  $...$  \(...\)  \[...\]
    const delimRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\\([\s\S]+?\\\)|\\\[[\s\S]+?\\\])/g;

    const parts: { type: 'text' | 'math'; content: string; display?: boolean }[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let hasMath = false;

    while ((match = delimRegex.exec(text)) !== null) {
      hasMath = true;

      if (match.index > lastIndex) {
        parts.push({ type: 'text', content: text.slice(lastIndex, match.index) });
      }

      const raw = match[0];
      let latex: string;
      let display = false;

      if (raw.startsWith('$$') && raw.endsWith('$$')) {
        latex = raw.slice(2, -2);
        display = true;
      } else if (raw.startsWith('$') && raw.endsWith('$')) {
        latex = raw.slice(1, -1);
      } else if (raw.startsWith('\\(') && raw.endsWith('\\)')) {
        latex = raw.slice(2, -2);
      } else if (raw.startsWith('\\[') && raw.endsWith('\\]')) {
        latex = raw.slice(2, -2);
        display = true;
      } else {
        latex = raw;
      }

      parts.push({ type: 'math', content: latex.trim(), display });
      lastIndex = match.index + match.length;
    }

    if (lastIndex < text.length) {
      parts.push({ type: 'text', content: text.slice(lastIndex) });
    }

    // No delimiters found — check for bare LaTeX commands in the full text
    if (!hasMath) {
      if (HAS_LATEX.test(text)) {
        return latexToHtml(text);
      }
      return null; // plain text, no math
    }

    // Build combined HTML from mixed parts
    return parts
      .map(p => {
        if (p.type === 'math') {
          const html = latexToHtml(p.content);
          return p.display
            ? `<span class="math-display">${html}</span>`
            : `<span class="math-inline">${html}</span>`;
        }
        return escapeHtml(p.content);
      })
      .join('');
  }, [children]);

  if (rendered === null) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span
      className={`math-rendered ${className}`}
      dangerouslySetInnerHTML={{ __html: rendered }}
    />
  );
}
