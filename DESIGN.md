# DESIGN.md — ImmoCRM

## 1. HERO

**Headline:** Le CRM que vos clients méritent vraiment.
**Subheadline:** Gérez vos clients, biens et pipeline de vente dans une interface moderne — avec synchronisation Jinka native.
**Primary CTA:** Essayer gratuitement

---

## 2. FEATURES

| Icon | Name | Description |
|------|------|-------------|
| `Kanban` | Pipeline visuel | Glissez vos affaires de "Nouveau contact" à "Acte signé" en un coup d'œil. |
| `Users` | Fiches clients | Centralisez les informations de vos acheteurs et vendeurs — budget, préférences, historique. |
| `Home` | Gestion des biens | Liez vos annonces Jinka à vos affaires, suivez le statut de publication en temps réel. |
| `RefreshCw` | Sync Jinka | Vos annonces se synchronisent automatiquement avec Jinka — plus de double saisie. |

---

## 3. VISUAL

- **Primary:** `#3b82f6` (blue-500 — professional, modern)
- **Accent:** `#10b981` (emerald-500 — for "synced" Jinka badges)
- **Background:** `#0a0f1e` (deep navy — dark-first)
- **Surface:** `#111827` (gray-900 — cards and panels)
- **Border:** `#1f2937` (gray-800)
- **Text primary:** `#f9fafb` (gray-50)
- **Text muted:** `#6b7280` (gray-500)

**Dark-first.** Clean, professional, minimal. Think Linear meets Notion.

---

## 4. EMPTY STATE

When no deals are in the pipeline:
- Large `Kanban` icon in `#1f2937` background circle
- Headline: "Votre pipeline est vide"
- Sub: "Ajoutez votre premier contact pour commencer"
- CTA button: "Nouveau contact"
- Cards for each stage show dotted borders with "+" icon

---

## 5. DEMO DATA

### Pipeline Deals (5)

1. **Appartement Haussmannien — Paris 8e**
   - Client: Sophie Marchand
   - Price: €1,240,000
   - Agent: Marie Dupont
   - Stage: Compromis signé
   - Jinka: Synced ✅

2. **Villa Contemporaine — Bordeaux Chartrons**
   - Client: Antoine & Lucie Bernard
   - Price: €875,000
   - Agent: Thomas Leroy
   - Stage: Offre faite
   - Jinka: Synced ✅

3. **Studio Meublé — Lyon 2e**
   - Client: Hugo Petit
   - Price: €195,000
   - Agent: Marie Dupont
   - Stage: Visite planifiée
   - Jinka: Pending 🔄

4. **Maison avec Jardin — Marseille 13e**
   - Client: Isabelle Moreau
   - Price: €520,000
   - Agent: Thomas Leroy
   - Stage: Nouveau contact
   - Jinka: Error ❌

5. **Loft Industriel — Paris 11e**
   - Client: Marc Fontaine
   - Price: €690,000
   - Agent: Marie Dupont
   - Stage: Acte signé
   - Jinka: Synced ✅

### Client List (5)

| Name | Phone | Email | Budget | Status |
|------|-------|-------|--------|--------|
| Sophie Marchand | +33 6 12 34 56 78 | sophie.marchand@gmail.com | €1.2M–€1.5M | Acheteur actif |
| Antoine Bernard | +33 6 23 45 67 89 | antoine.bernard@pro.fr | €800k–€950k | En négociation |
| Hugo Petit | +33 6 34 56 78 90 | hugo.petit@outlook.fr | €180k–€220k | Premier achat |
| Isabelle Moreau | +33 6 45 67 89 01 | i.moreau@orange.fr | €500k–€600k | Recherche active |
| Marc Fontaine | +33 6 56 78 90 12 | marc.fontaine@sfr.fr | €650k–€750k | Transaction conclue |

### Listings (3)

1. **Rue de la Paix, Paris 2e** — 85m² — €990,000 — Jinka: Synced ✅
2. **Quai des Chartrons, Bordeaux** — 145m² — €875,000 — Jinka: Pending 🔄
3. **Place Bellecour, Lyon 2e** — 42m² — €210,000 — Jinka: Error ❌

---

## 6. TONE

**Adjectives:** Professional, crisp, trustworthy, modern, French-business-chic.
Like if Linear designed a CRM for a Parisian agence immobilière.
Clean lines. No gradients. Lots of whitespace. Dark navy feels premium, not gloomy.
