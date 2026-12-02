import React from 'react';
import { Link } from 'react-router-dom';
import { LangContext, translateText, translateTree } from '../i18n/index.jsx';

// Screen-file name used in the mockups -> app route.
export const ROUTES = {
  'Main.dc.html': '/',
  'WaitingFor.dc.html': '/waiting',
  'ClientList.dc.html': '/clients',
  'Client360.dc.html': '/clients/360',
  'Onboarding.dc.html': '/onboarding',
  'NeedsAssessment.dc.html': '/needs-assessment',
  'Pipeline.dc.html': '/pipeline',
  'Tender.dc.html': '/tenders',
  'QuoteComparison.dc.html': '/quotes',
  'Policies.dc.html': '/policies',
  'Renewals.dc.html': '/renewals',
  'ClaimDetail.dc.html': '/claims',
  'Complaints.dc.html': '/complaints',
  'Commission.dc.html': '/commission',
  'Offboarding.dc.html': '/offboarding',
  'Dashboard.dc.html': '/dashboards',
  'Admin.dc.html': '/admin',
  'Login.dc.html': '/login',
};

// Each screen keeps its state while the app is open, so navigating away and back
// does not lose what you entered. Refreshing the page resets to the sample data.
const screenCache = {};
const TRANSIENT = ['toast', 'modal', 'form', 'confirmId', 'draft', 'decOpen', 'leadOpen', 'newOpen', 'lostOpen', 'noBidOpen', 'actionsOpen', 'newMenu', 'showTimeout', 'assignOpen'];

/**
 * Base class for every screen.
 * A screen defines renderVals() (state -> values and action handlers) and view(V) (markup).
 */
export class DCLogic extends React.Component {
  // Every screen re-renders when the language changes; its output is translated in render().
  static contextType = LangContext;

  constructor(props) {
    super(props);
    this.state = {};
  }
  cacheKey() {
    return this.props.cacheKey || this.constructor.screenKey;
  }
  componentDidMount() {
    const key = this.cacheKey();
    if (key && screenCache[key]) {
      // Restore data and filters, but not transient overlays (toasts, dialogs, menus).
      const saved = { ...screenCache[key] };
      TRANSIENT.forEach((k) => { delete saved[k]; });
      this.setState(saved);
    }
  }
  componentDidUpdate() {
    const key = this.cacheKey();
    if (key) screenCache[key] = this.state;
  }
  // Translate text built in logic that ends up somewhere render() does not translate (e.g. an editable draft).
  t(text) {
    return translateText(text, this.context.lang);
  }
  render() {
    return translateTree(this.view(this.renderVals()), this.context.lang);
  }
}

// Turn a CSS declaration string ("color:#fff; border-color: red") into a React style object.
const styleCache = new Map();
export function css(text) {
  if (!text) return undefined;
  if (styleCache.has(text)) return styleCache.get(text);
  const out = {};
  String(text).split(';').forEach((decl) => {
    const i = decl.indexOf(':');
    if (i < 0) return;
    const prop = decl.slice(0, i).trim();
    const value = decl.slice(i + 1).trim();
    if (!prop || !value) return;
    const key = prop.startsWith('--') ? prop : prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[key] = value;
  });
  if (styleCache.size > 5000) styleCache.clear();
  styleCache.set(text, out);
  return out;
}

// Link that understands mockup screen names ("Policies.dc.html") as well as app routes.
export function A({ href, children, ...rest }) {
  const to = href && (ROUTES[href] || (href.startsWith('/') ? href : null));
  if (to) return <Link to={to} {...rest}>{children}</Link>;
  return (
    <a href={href || '#'} onClick={(e) => { if (!href || href === '#') e.preventDefault(); }} {...rest}>
      {children}
    </a>
  );
}
