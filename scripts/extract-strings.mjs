// Collects user-visible English strings and dynamic-string patterns from src/ so they can be
// translated in src/i18n/fr.js. Usage: node scripts/extract-strings.mjs [--missing] > out.json
// With --missing, only strings that fr.js does not translate yet are listed.
import fs from 'fs';
import path from 'path';
import { parse } from '@babel/parser';
import _traverse from '@babel/traverse';
const traverse = _traverse.default;

const ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'label'];
const root = path.resolve('src');
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== 'i18n') walk(p); } else if (/\.jsx?$/.test(f)) files.push(p); } })(root);

// Same whitespace rule React's JSX transform uses for text children.
function cleanJsx(text) {
  const lines = text.split(/\r\n|\n|\r/);
  let last = 0; lines.forEach((l, i) => { if (/[^ \t]/.test(l)) last = i; });
  let out = '';
  lines.forEach((line, i) => {
    let t = line.replace(/\t/g, ' ');
    if (i !== 0) t = t.replace(/^[ ]+/, '');
    if (i !== lines.length - 1) t = t.replace(/[ ]+$/, '');
    if (t) { if (i !== last) t += ' '; out += t; }
  });
  return out;
}
const hasWords = (s) => /[A-Za-z]{2,}/.test(s);
const looksLikeCode = (s) => /^[\w.-]+\.(pdf|jpg|png|csv|xlsx|docx|html)$/i.test(s) || /[;{}#]|=>|^\s*[a-z-]+\s*:/.test(s) || /@/.test(s) || /^[a-z]+([A-Z][a-z]*)+$/.test(s) || /^[A-Z]{2,}[-_]?\d/.test(s) || /^(https?:|\/)/.test(s);
function isDisplay(s, fromJs) {
  const t = s.trim();
  if (!t || !hasWords(t) || looksLikeCode(t)) return false;
  if (fromJs && !/\s/.test(t) && !/^[A-Z][a-z]/.test(t)) return false; // bare keys like 'myday'
  return true;
}

const exact = new Map(); const patterns = new Map();
const add = (map, s, file) => { if (!map.has(s)) map.set(s, path.relative(root, file)); };

function flattenConcat(node, out) {
  if (node.type === 'BinaryExpression' && node.operator === '+') { flattenConcat(node.left, out); flattenConcat(node.right, out); }
  else out.push(node);
  return out;
}
function partsToPattern(parts) {
  let n = 0, s = '', lits = '';
  for (const p of parts) {
    if (p.type === 'StringLiteral') { s += p.value; lits += p.value; }
    else if (p.type === 'TemplateLiteral' && p.expressions.length === 0) { s += p.quasis[0].value.cooked; lits += p.quasis[0].value.cooked; }
    else s += '{' + (n++) + '}';
  }
  return n > 0 && hasWords(lits.replace(/\bRWF\b/g, '')) && !looksLikeCode(lits.trim()) ? s : null;
}

for (const file of files) {
  const ast = parse(fs.readFileSync(file, 'utf8'), { sourceType: 'module', plugins: ['jsx', 'classProperties'] });
  const inConcat = new Set();
  traverse(ast, {
    BinaryExpression(p) {
      if (p.node.operator !== '+' || (p.parent.type === 'BinaryExpression' && p.parent.operator === '+')) return;
      const parts = flattenConcat(p.node, []);
      if (!parts.some((x) => x.type === 'StringLiteral')) return;
      parts.forEach((x) => inConcat.add(x));
      const pat = partsToPattern(parts);
      if (pat) add(patterns, pat.trim(), file);
    },
    TemplateLiteral(p) {
      if (p.node.expressions.length === 0) { const v = p.node.quasis[0].value.cooked; if (isDisplay(v, true)) add(exact, v.trim(), file); return; }
      const lits = p.node.quasis.map((q) => q.value.cooked).join('');
      if (!hasWords(lits) || looksLikeCode(lits) || p.parent.type === 'CallExpression' && p.parent.callee.name === 'css') return;
      let s = ''; p.node.quasis.forEach((q, i) => { s += q.value.cooked; if (i < p.node.expressions.length) s += '{' + i + '}'; });
      add(patterns, s.trim(), file);
    },
    StringLiteral(p) {
      const par = p.parent;
      if (inConcat.has(p.node) || par.type === 'ImportDeclaration' || par.type === 'ObjectProperty' && par.key === p.node) return;
      if (par.type === 'JSXAttribute') { if (ATTRS.includes(par.name.name) && isDisplay(p.node.value, false)) add(exact, p.node.value.trim(), file); return; }
      if (par.type === 'CallExpression' && ['css', 'tone', 'setTimeout', 'querySelector', 'getElementById'].includes(par.callee.name || par.callee.property?.name)) return;
      if (isDisplay(p.node.value, true)) add(exact, p.node.value.trim(), file);
    },
    JSXElement(p) {
      const kids = p.node.children.filter((c) => !(c.type === 'JSXText' && !cleanJsx(c.value)));
      const texts = kids.filter((c) => c.type === 'JSXText').map((c) => cleanJsx(c.value));
      let s = '', n = 0, words = '';
      for (const c of kids) {
        if (c.type === 'JSXText') { const t = cleanJsx(c.value); s += t; words += t; }
        else if (c.type === 'JSXExpressionContainer' && c.expression.type === 'StringLiteral') { s += c.expression.value; words += c.expression.value; }
        else if (c.type === 'JSXExpressionContainer' && c.expression.type !== 'JSXEmptyExpression') s += '{' + (n++) + '}';
        else { s = null; break; }
      }
      // Text mixed only with {expressions} is rendered as one string, so it is translated as one pattern.
      if (s !== null && n > 0 && hasWords(words)) add(patterns, s.trim(), file);
      else texts.forEach((t) => { if (isDisplay(t, false)) add(exact, t.trim(), file); });
    },
  });
}

let fr = {};
if (process.argv.includes('--missing')) fr = (await import(path.resolve('src/i18n/fr.js'))).default;
const out = {};
for (const [kind, map] of [['exact', exact], ['patterns', patterns]]) {
  for (const [s, f] of map) { if (fr[s] !== undefined) continue; ((out[f] ||= { exact: [], patterns: [] })[kind]).push(s); }
}
const total = Object.values(out).reduce((a, v) => a + v.exact.length + v.patterns.length, 0);
console.error('strings:', total);
console.log(JSON.stringify(out, null, 1));
