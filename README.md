# AI-spejlet

Sammenligner hvad AI ved om din virksomhed – med hvad I selv kommunikerer.

---

## Deploy til Vercel (trin for trin)

### 1. Opret GitHub-konto (hvis du ikke har en)
Gå til https://github.com og opret en gratis konto.

### 2. Opret et nyt repository
- Klik på **"New repository"**
- Giv det navnet `ai-spejlet`
- Sæt det til **Private**
- Klik **"Create repository"**

### 3. Upload filerne
På GitHub-siden for dit nye repo:
- Klik **"uploading an existing file"**
- Upload ALLE filer fra dette projekt — inkl. mapperne `src/app/` og `src/app/api/analyser/`
- Klik **"Commit changes"**

### 4. Opret Vercel-konto
Gå til https://vercel.com og log ind med din GitHub-konto.

### 5. Importér projektet
- Klik **"Add New Project"**
- Vælg dit `ai-spejlet` repository
- Klik **"Import"**

### 6. Tilføj API-nøglen
Inden du klikker Deploy:
- Fold **"Environment Variables"** ud
- Tilføj:
  - **Name:** `ANTHROPIC_API_KEY`
  - **Value:** din nøgle (starter med `sk-ant-...`)
- Klik **"Add"**

### 7. Deploy
- Klik **"Deploy"**
- Efter 1-2 minutter er den live på en URL som `ai-spejlet.vercel.app`

### 8. Eget domæne (valgfrit)
Vil du have den på `spejlet.minna.dk`?
- Gå til **Settings → Domains** i Vercel
- Tilføj `spejlet.minna.dk`
- Vercel viser dig hvilken DNS-record du skal tilføje hos dit domænehotel

---

## Lokal udvikling

```bash
npm install
cp .env.local.example .env.local
# Indsæt din API-nøgle i .env.local
npm run dev
```

Åbn http://localhost:3000
