exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  const token = (event.headers.authorization || '').replace('Bearer ', '');
  if (!token) return { statusCode: 401, body: JSON.stringify({ error: 'Missing access token' }) };
  const r = await fetch('https://api.minepi.com/v2/me', { headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) return { statusCode: 401, body: JSON.stringify({ error: 'Unauthorized' }) };
  const user = await r.json();
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid: user.uid, username: user.username }) };
};
