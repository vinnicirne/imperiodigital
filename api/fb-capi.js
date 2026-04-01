/**
 * Serverless function para enviar eventos para a Facebook Conversions API
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Apenas POST permitido' });
  }

  const { eventName, userData, eventSourceUrl, eventId, customData } = req.body;

  // Variáveis de ambiente
  const PIXEL_ID = process.env.FB_PIXEL_ID || '1628567054841422';
  const ACCESS_TOKEN = process.env.FB_ACCESS_TOKEN;
  const TEST_CODE = process.env.FB_TEST_EVENT_CODE;

  if (!ACCESS_TOKEN) {
    return res.status(500).json({ message: 'FB_ACCESS_TOKEN não configurado no servidor' });
  }

  const endpoint = `https://graph.facebook.com/v11.0/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`;

  const eventTime = Math.floor(Date.now() / 1000);

  const fbEvent = {
    data: [
      {
        event_name: eventName,
        event_time: eventTime,
        event_id: eventId,
        action_source: 'website',
        event_source_url: eventSourceUrl,
        user_data: {
          client_ip_address: req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1',
          client_user_agent: req.headers['user-agent'],
          fbp: userData.fbp ? [userData.fbp] : undefined,
          fbc: userData.fbc ? [userData.fbc] : undefined,
          external_id: userData.external_id ? [userData.external_id] : undefined,
          em: userData.em ? [userData.em] : undefined, 
          ph: userData.ph ? [userData.ph] : undefined,
        },
        custom_data: customData || {},
        original_event_data: {
          event_name: eventName,
          event_time: eventTime
        }
      },
    ],
  };

  // Se estivermos em modo teste, adicionamos o código
  if (TEST_CODE) {
    fbEvent.test_event_code = TEST_CODE;
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fbEvent),
    });

    const result = await response.json();
    return res.status(response.status).json(result);
  } catch (error) {
    console.error('Erro ao enviar para Meta CAPI:', error);
    return res.status(500).json({ message: 'Erro interno no servidor', error: error.message });
  }
}
