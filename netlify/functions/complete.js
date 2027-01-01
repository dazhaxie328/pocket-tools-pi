exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  const { paymentId, txid } = JSON.parse(event.body || '{}');
  if (!paymentId || !txid) return { statusCode: 400, body: JSON.stringify({ error: 'paymentId and txid required' }) };
  const key = process.env.PI_API_KEY;
  if (!key) return { statusCode: 500, body: JSON.stringify({ error: 'PI_API_KEY not set' }) };
  const r = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/complete`, {
    method: 'POST',
    headers: { Authorization: `Key ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ txid })
  });
  return { statusCode: r.status, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(await r.json().catch(() => ({}))) };
};
