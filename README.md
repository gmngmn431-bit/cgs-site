# C.G.S — Chafik Groups Service (redesign premium)

Ouvrir `index.html` (ou servir le dossier : `python3 -m http.server`).

## Structure
- `index.html` — page complète (hero 3 slides, 6 services + détails, qui sommes-nous, secteurs, approche, carrières, contact/devis)
- `css/style.css` — design system charcoal / blanc / rouge foncé, responsive 360→1920
- `js/main.js` — slider, menu mobile, révélations, validation du formulaire
- `assets/*.webp` — images extraites de l'ancien fichier et optimisées (3,47 Mo → ~1 Mo au total)

## À configurer avant mise en ligne
1. **Formulaire devis** : aucun backend n'est branché. Le formulaire prépare honnêtement un e-mail (mailto vers c.g.service05@gmail.com) ou un message WhatsApp (06 61 34 22 63), sans faux message de succès. Pour un envoi automatique : brancher Formspree / Web3Forms / un backend et remplacer le handler dans `js/main.js`.
2. **Canonical / domaine** : remplacer `https://example.com/` dans `index.html` par le domaine officiel.
3. Aucune donnée inventée : pas de statistiques, certifications, avis ou logos clients. Les visuels sont marqués illustratifs (certains générés par IA), comme dans l'original.

## Améliorations AI Studio intégrées
- Cartes services/secteurs/étapes en dégradé charcoal, numérotation services 01/06 → 06/06.
- Rouge rationné aux CTA devis (nav, hero, formulaire, barre mobile) ; boutons secondaires sombres/clairs.
- Rouges WCAG séparés : `--red` 7,0:1 sur blanc, `--red-bright` 6,0:1 sur fond sombre, `--red-display` grand affichage uniquement.
- Typographie fluide `clamp()` (titres, lead, eyebrow, espacements), `:focus-visible` renforcé (variante claire sur fond sombre).
- Barre d'action mobile fixe (Appeler / Demander un devis) avec `env(safe-area-inset-bottom)` + `viewport-fit=cover`.
