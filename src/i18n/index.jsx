import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import fr from './fr.js';

/*
 * Language support (English / French).
 *
 * English text is the translation key (gettext style), so screens keep their English markup
 * and logic. When French is selected, every screen's rendered output passes through
 * translateTree(), which swaps visible text (JSX text and the attributes in ATTRS) for its
 * entry in fr.js. Data values, <option> values and form input values are never changed, so
 * filters and comparisons in the screen logic keep working on the English values.
 *
 * fr.js entries come in two kinds:
 *   'Items waiting': 'Éléments en attente'                       exact text
 *   '{0} days · target {1}': '{0} jours · objectif {1}'           text built from values
 * A key can be prefixed with a tag name ('button|Open') when a word needs a different
 * translation in that element.
 *
 * To find untranslated text: run `node scripts/extract-strings.mjs --missing`, or switch to
 * French in dev and run window.__i18nMissing() in the browser console.
 */

export const LANGS = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
];
const STORAGE_KEY = 'brokerdesk.lang';
const DICTS = { fr };
const ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'label'];
const SKIP_TAGS = new Set(['textarea', 'style', 'script', 'code', 'pre']);

const LangContext = createContext({ lang: 'en', setLang: () => {} });
export { LangContext };

function readSaved() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v && LANGS.some((l) => l.code === v)) return v;
  } catch { /* storage unavailable */ }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readSaved);
  const setLang = useCallback((code) => {
    setLangState(code);
    try { localStorage.setItem(STORAGE_KEY, code); } catch { /* storage unavailable */ }
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

// ---- Dictionary compilation -------------------------------------------------------------

const compiled = {};
function compile(lang) {
  if (compiled[lang]) return compiled[lang];
  const dict = DICTS[lang] || {};
  const exact = new Map();
  const patterns = [];
  for (const [key, value] of Object.entries(dict)) {
    if (!value) continue;
    if (/\{\d+\}/.test(key.slice(key.indexOf('|') + 1))) {
      const bar = key.indexOf('|');
      const tag = bar > 0 && /^[a-z0-9]+$/.test(key.slice(0, bar)) ? key.slice(0, bar) : null;
      const src = tag ? key.slice(bar + 1) : key;
      const order = [];
      const literals = src.split(/\{(\d+)\}/).filter((part, i) => (i % 2 ? (order.push(Number(part)), false) : true));
      const re = new RegExp('^' + literals.map((l) => l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('([\\s\\S]*?)') + '$');
      const longest = literals.reduce((a, b) => (b.length > a.length ? b : a), '');
      patterns.push({ tag, re, order, out: value, longest, weight: literals.join('').length });
    } else {
      exact.set(key, value);
    }
  }
  patterns.sort((a, b) => b.weight - a.weight);
  compiled[lang] = { exact, patterns, memo: new Map() };
  return compiled[lang];
}

const MONTHS_FR = { Jan: 'janv.', Feb: 'févr.', Mar: 'mars', Apr: 'avr.', May: 'mai', Jun: 'juin', Jul: 'juil.', Aug: 'août', Sep: 'sept.', Oct: 'oct.', Nov: 'nov.', Dec: 'déc.',
  January: 'janvier', February: 'février', March: 'mars', April: 'avril', June: 'juin', July: 'juillet', August: 'août', September: 'septembre', October: 'octobre', November: 'novembre', December: 'décembre' };
const DAYS_FR = { Mon: 'lun.', Tue: 'mar.', Wed: 'mer.', Thu: 'jeu.', Fri: 'ven.', Sat: 'sam.', Sun: 'dim.',
  Monday: 'lundi', Tuesday: 'mardi', Wednesday: 'mercredi', Thursday: 'jeudi', Friday: 'vendredi', Saturday: 'samedi', Sunday: 'dimanche' };
const MONTH_RE = 'Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?';
const DATE_RE = new RegExp('\\b(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),? )?(\\d{1,2}) (' + MONTH_RE + ')\\b|\\b(' + MONTH_RE + ") (\\d{4}|'\\d{2})\\b", 'g');

// Dates such as "24 Sep 2026", "Thu 24 Sep" or "Sep 2026" appear inside data and sentences.
function localizeDates(text, lang) {
  if (lang !== 'fr' || !/\d/.test(text)) return text;
  return text.replace(DATE_RE, (m, day, d, mon, mon2, year) => {
    if (mon2) return MONTHS_FR[mon2] + ' ' + year;
    return (day ? DAYS_FR[day] + ' ' : '') + d + ' ' + MONTHS_FR[mon];
  });
}

let missing = null;

function lookup(core, lang, tag, depth) {
  const c = compile(lang);
  const hit = (tag && c.exact.get(tag + '|' + core)) ?? c.exact.get(core);
  if (hit !== undefined) return hit;
  if (depth < 2) {
    for (const p of c.patterns) {
      if (p.tag && p.tag !== tag) continue;
      if (p.longest && !core.includes(p.longest)) continue;
      const m = p.re.exec(core);
      if (!m) continue;
      return p.out.replace(/\{(\d+)\}/g, (_, n) => {
        const v = m[p.order.indexOf(Number(n)) + 1] ?? '';
        return translateText(v, lang, null, depth + 1);
      });
    }
  }
  return null;
}

/** Translate one piece of English text. Leading and trailing whitespace is kept. */
export function translateText(text, lang, tag = null, depth = 0) {
  if (lang === 'en' || typeof text !== 'string' || !/[A-Za-z]/.test(text)) return text;
  const c = compile(lang);
  const memoKey = depth + '\u0000' + (tag || '') + '\u0000' + text;
  if (c.memo.has(memoKey)) return c.memo.get(memoKey);
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
  let out = lookup(m[2], lang, tag, depth);
  if (out === null) {
    out = m[2];
    if (missing && depth === 0 && /[a-z]{2,}/.test(out)) missing.add(out);
  }
  out = m[1] + localizeDates(out, lang) + m[3];
  if (c.memo.size > 20000) c.memo.clear();
  c.memo.set(memoKey, out);
  return out;
}

// ---- React tree translation ---------------------------------------------------------------

const isPrimitive = (x) => typeof x === 'string' || typeof x === 'number';

function translateChildren(children, lang, tag) {
  if (typeof children === 'string') return translateText(children, lang, tag);
  if (!Array.isArray(children)) return translateTree(children, lang, tag);
  // Text mixed with {values}, e.g. ["Expires in ", 12, " days"], is one sentence: translate it whole.
  if (children.length > 1 && children.every((c) => isPrimitive(c) || c == null || typeof c === 'boolean')
      && children.some((c) => typeof c === 'string' && /[A-Za-z]/.test(c))) {
    const joined = children.filter(isPrimitive).join('');
    const whole = translateText(joined, lang, tag);
    if (whole !== joined || lookup(joined.trim(), lang, tag, 0) !== null) return whole;
  }
  let changed = false;
  const out = children.map((c) => { const t = translateTree(c, lang, tag); if (t !== c) changed = true; return t; });
  return changed ? out : children;
}

/** Return a copy of a rendered React tree with its visible English text translated. */
export function translateTree(node, lang, parentTag = null) {
  if (lang === 'en' || node == null || typeof node === 'boolean' || typeof node === 'number') return node;
  if (typeof node === 'string') return translateText(node, lang, parentTag);
  if (Array.isArray(node)) {
    let changed = false;
    const out = node.map((c) => { const t = translateTree(c, lang, parentTag); if (t !== c) changed = true; return t; });
    return changed ? out : node;
  }
  if (!React.isValidElement(node)) return node;
  const tag = typeof node.type === 'string' ? node.type : null;
  const props = node.props;
  if (tag === 'textarea') {
    // Pre-filled sample text is shown translated; once edited, the user's own text is shown as typed.
    if (typeof props.value !== 'string') return node;
    const hit = compile(lang).exact.get(props.value.trim());
    return hit === undefined ? node : React.cloneElement(node, { value: hit });
  }
  if (SKIP_TAGS.has(tag)) return node;
  const next = {};
  let changed = false;
  for (const a of ATTRS) {
    if (typeof props[a] === 'string') {
      const t = translateText(props[a], lang, tag);
      if (t !== props[a]) { next[a] = t; changed = true; }
    }
  }
  let children = props.children;
  if (children !== undefined) {
    const t = translateChildren(children, lang, tag);
    if (t !== children) {
      // An <option> without a value uses its text as its value: keep that value in English.
      if (tag === 'option' && props.value === undefined) {
        next.value = Array.isArray(children) ? children.filter(isPrimitive).join('') : String(children);
      }
      children = t;
      changed = true;
    }
  }
  if (!changed) return node;
  // Pass array children as separate arguments, as JSX does, so React's key checks stay the same.
  return Array.isArray(children) && Array.isArray(props.children)
    ? React.cloneElement(node, next, ...children)
    : React.cloneElement(node, { ...next, children });
}

/** For function components: returns a function that translates a rendered tree or a string. */
export function useTranslate() {
  const { lang } = useLang();
  return useCallback((x) => (typeof x === 'string' ? translateText(x, lang) : translateTree(x, lang)), [lang]);
}

// Dev helper: in French, window.__i18nMissing() lists the text shown so far that has no translation.
if (import.meta.env && import.meta.env.DEV && typeof window !== 'undefined') {
  missing = new Set();
  window.__i18nMissing = () => [...missing].sort();
}

// ---- Language switcher ----------------------------------------------------------------------

export function LanguageSwitcher({ accent = '#1F5F8B', className = '' }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label={lang === 'fr' ? 'Langue' : 'Language'} className={'flex items-center border border-[#DEDBD2] rounded-[8px] p-[2px] bg-[#FFFFFF] ' + className}>
      {LANGS.map((l) => {
        const on = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            title={l.name}
            aria-pressed={on}
            onClick={() => setLang(l.code)}
            className="h-[28px] min-w-[36px] p-[0_8px] border-0 rounded-[6px] text-[12px] font-semibold justify-center"
            style={on ? { background: accent, color: '#FFFFFF' } : { background: 'transparent', color: '#5B616B' }}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
