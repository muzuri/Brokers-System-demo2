// French dictionary: English text -> French text. See src/i18n/index.jsx for how keys work.
// Split by screen to keep files manageable; a string shared by several screens is listed once.
import common from './fr/common.js';
import work from './fr/work.js';
import clients from './fr/clients.js';
import onboarding from './fr/onboarding.js';
import pipeline from './fr/pipeline.js';
import tenders from './fr/tenders.js';
import quotes from './fr/quotes.js';
import policies from './fr/policies.js';
import renewals from './fr/renewals.js';
import claims from './fr/claims.js';
import service from './fr/service.js';
import commission from './fr/commission.js';
import dashboards from './fr/dashboards.js';
import admin from './fr/admin.js';

export default {
  ...admin, ...dashboards, ...commission, ...service, ...claims, ...renewals, ...policies,
  ...quotes, ...tenders, ...pipeline, ...onboarding, ...clients, ...work, ...common,
};
