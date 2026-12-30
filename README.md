# Élan — Suivi d'entraînement et fitness (Mobile Money Togo)

Application web autonome (HTML/CSS/JS, PWA installable et utilisable hors-ligne) avec **Pass Élan Pro : 6 560 FCFA / 30 jours** (≈ 10 € / mois).

## Mode actif : Transfert direct + WhatsApp + codes d'activation (sans NIF)
1. Ouvrez `index.html` et renseignez vos numéros dans `BILLING` :
   - `mixxPhone` : votre numéro Mixx by Yas (ex T-Money), 8 chiffres sans `+228`
   - `floozPhone` : votre numéro Flooz (Moov Africa Togo), 8 chiffres sans `+228`
   - `whatsappPhone` : votre numéro WhatsApp avec indicatif sans `+` (ex : `'22890000000'`)
2. Vos **30 codes d'activation privés** sont enregistrés **hors de ce dossier** dans `/home/antigravity/elan-codes-prives.txt`.
   - Seules leurs empreintes **SHA-256** sont présentes dans `index.html` : personne ne peut deviner un code en lisant le code source.
   - Après réception d'un transfert de `6 560 FCFA`, envoyez un code non utilisé au client sur WhatsApp et rayez-le de votre liste.

## Passer en automatique (FedaPay) plus tard
Une fois votre compte FedaPay validé (NIF / KYC), changez simplement dans `index.html` :
```js
mode: 'fedapay',
```
La clé publique `pk_live_...` est déjà renseignée. *(Ne mettez jamais de clé secrète `sk_live_...` dans `index.html`.)*

## Mise en ligne
- **GitHub Pages** : pousser ce dossier (sans `elan-codes-prives.txt` !) sur un dépôt GitHub → *Settings → Pages → Deploy from branch (`main` / root)*.
- **Netlify Drop** : glisser-déposer ce dossier sur https://app.netlify.com/drop.
- **Vercel** : importer le dépôt GitHub.
