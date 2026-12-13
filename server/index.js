import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data.json');
const PORT = Number(process.env.PORT || 4000);

function readDb() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    }
  } catch {
    // Fallback to empty db
  }
  return { products: [], orders: [], enquiries: [] };
}

function writeDb(db) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf8');
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const db = readDb();

  if (req.method === 'GET' && url.pathname === '/api/health') {
    sendJson(res, 200, {
      ok: true,
      razorpayConfigured: Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET),
    });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/products') {
    sendJson(res, 200, { products: db.products });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/orders') {
    const body = await parseBody(req);
    const order = {
      id: body.id || `TCBA-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
    };
    db.orders.unshift(order);
    writeDb(db);
    sendJson(res, 201, { order });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/payments/razorpay/order') {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      sendJson(res, 503, {
        configured: false,
        message: 'Razorpay credentials (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are not configured in environment.',
      });
      return;
    }

    const body = await parseBody(req);
    const amountPaise = Math.round(Number(body.amount || 0) * 100);
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt: body.receipt || `rcpt_${Date.now()}`,
      }),
    });
    const rzpData = await rzpRes.json();
    sendJson(res, rzpRes.status, { configured: true, keyId, order: rzpData });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/payments/razorpay/verify') {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      sendJson(res, 503, { verified: false, message: 'Razorpay secret not configured.' });
      return;
    }
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await parseBody(req);
    const expected = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');
    sendJson(res, 200, { verified: expected === razorpay_signature });
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`The Closet By Archana API listening on http://localhost:${PORT}`);
});

