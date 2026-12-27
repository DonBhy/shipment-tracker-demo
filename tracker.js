// Shipment tracker core logic. Works in the browser and in Node (for tests).
(function (root) {
  const STAGES = ['Order confirmed', 'At supplier', 'Shipped', 'In transit', 'At port / border', 'Customs clearance', 'Out for delivery', 'Delivered'];

  function progress(shipment) {
    const idx = STAGES.indexOf(shipment.stage);
    return idx < 0 ? 0 : Math.round((idx / (STAGES.length - 1)) * 100);
  }
  function isLate(shipment, today) {
    return shipment.stage !== 'Delivered' && shipment.eta && shipment.eta < today;
  }
  function whatsappMessage(shipment) {
    const lines = [
      'Hello ' + shipment.customer + ', update on your shipment ' + shipment.ref + '.',
      'Status: ' + shipment.stage + ' (' + progress(shipment) + '% of the journey).',
      'Route: ' + shipment.origin + ' → ' + shipment.destination + '.'
    ];
    if (shipment.stage === 'Delivered') lines.push('Your goods have been delivered. Thank you.');
    else if (shipment.eta) lines.push('Expected arrival: ' + shipment.eta + '. We will update you at the next step.');
    return lines.join('\n');
  }
  function search(shipments, query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return shipments.slice();
    return shipments.filter((s) =>
      [s.ref, s.customer, s.origin, s.destination, s.stage].join(' ').toLowerCase().includes(q));
  }
  const api = { STAGES, progress, isLate, whatsappMessage, search };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ShipmentTracker = api;
})(typeof window !== 'undefined' ? window : globalThis);
