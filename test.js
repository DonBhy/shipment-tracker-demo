const assert = require('assert');
const { STAGES, progress, isLate, whatsappMessage, search } = require('./tracker.js');

assert.strictEqual(STAGES.length, 8);
assert.strictEqual(progress({ stage: 'Order confirmed' }), 0);
assert.strictEqual(progress({ stage: 'Delivered' }), 100);
assert.ok(isLate({ stage: 'In transit', eta: '2026-12-01' }, '2026-12-27'));
assert.ok(!isLate({ stage: 'Delivered', eta: '2026-12-01' }, '2026-12-27'));

const msg = whatsappMessage({ ref: 'SHP-1001', customer: 'Nairobi Retail Ltd', origin: 'Guangzhou', destination: 'Nairobi', stage: 'Customs clearance', eta: '2026-12-30' });
assert.ok(msg.includes('SHP-1001') && msg.includes('Customs clearance') && msg.includes('2026-12-30'));

const rows = [
  { ref: 'SHP-1001', customer: 'A', origin: 'Guangzhou', destination: 'Nairobi', stage: 'Shipped' },
  { ref: 'SHP-1002', customer: 'B', origin: 'Mombasa', destination: 'Kampala', stage: 'In transit' }
];
assert.strictEqual(search(rows, 'kampala').length, 1);
assert.strictEqual(search(rows, '').length, 2);

console.log('All shipment tracker logic passes.');
