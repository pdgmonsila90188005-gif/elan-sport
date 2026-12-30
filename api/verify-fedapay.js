/**
 * Exemple de vérification serveur FedaPay (Vercel Function / Node.js)
 * IMPORTANT : ne placez JAMAIS votre clé secrète FedaPay dans index.html !
 * Configurez la variable d'environnement FEDAPAY_SECRET_KEY dans votre hébergeur.
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const secretKey = process.env.FEDAPAY_SECRET_KEY;
  const env = process.env.FEDAPAY_ENV === 'live' ? 'api' : 'sandbox-api';
  const { transactionId } = req.body || {};

  if (!secretKey) {
    return res.status(500).json({ error: 'FEDAPAY_SECRET_KEY manquante' });
  }
  if (!transactionId) {
    return res.status(400).json({ error: 'transactionId manquant' });
  }

  try {
    const response = await fetch(`https://${env}.fedapay.com/v1/transactions/${encodeURIComponent(transactionId)}`, {
      headers: {
        Authorization: `Bearer ${secretKey}`,
        Accept: 'application/json'
      }
    });

    if (!response.ok) {
      return res.status(502).json({ approved: false, error: 'Erreur API FedaPay' });
    }

    const data = await response.json();
    const tx = data['v1/transaction'] || data.transaction || data;
    const approved = tx.status === 'approved' && Number(tx.amount) >= 6560;

    // TODO (production) : enregistrer l'abonnement actif (+30 jours) dans Supabase / PostgreSQL
    return res.status(200).json({
      approved,
      status: tx.status,
      amount: tx.amount,
      currency: tx.currency_id
    });
  } catch (err) {
    return res.status(500).json({ approved: false, error: 'Erreur interne' });
  }
}
