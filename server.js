const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

const WEBHOOK_URL = "https://discord.com/api/webhooks/1535718858294431814/Tg3uT23Rae6vBE_tUJoBq_CO7T0uPMB9wn7LN1W9Ht1pnobuWrZWEa-MMt-WbrxCu29q";

app.post('/log', async (req, res) => {
  try {
    const r = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    res.status(r.status).send(await r.text());
  } catch (e) {
    res.status(500).send(e.message);
  }
});

app.get('/', (_, res) => res.send('Proxy çalışıyor boss man.'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Proxy ' + PORT + ' portunda.'));
