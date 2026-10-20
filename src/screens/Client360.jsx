import React from 'react';
import Clients from './Clients.jsx';

// Client 360: the Clients screen opened straight on one client's 360 view (Rwanda Transport Ltd by default).
export default function Client360({ clientId = 2 }) {
  return <Clients startView="detail" startId={clientId} cacheKey="client360" />;
}
