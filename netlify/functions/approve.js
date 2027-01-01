exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  const { paymentId } = JSON.parse(event.body || '{}');
  if (!paymentId) return { statusCode: 400, body: JSON.stringify({ error: 'paymentId required' }) };
  const key = process.env.PI_API_KEY;
  if (!key) return { statusCode: 500, body: JSON.stringify({ error: 'PI_API_KEY not set' }) };
  // Verify amount before approving
  const check = await fetch(`https://api.minepi.com/v2/payments/${paymentId}`, { headers: { Authorization: `Key ${key}` } });
  const payment = await check.json().catch(() => ({}));
  if (!check.ok) return { statusCode: check.status, body: JSON.stringify(payment) };
  if (Number(payment.amount) !== 0.1) return { statusCode: 400, body: JSON.stringify({ error: 'Unexpected amount' }) };
  const r = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/approve`, { method: 'POST', headers: { Authorization: `Key ${key}` } });
  return { statusCode: r.status, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(await r.json().catch(() => ({}))) };
};
