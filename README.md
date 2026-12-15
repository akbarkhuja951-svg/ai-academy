# AI Academy (MVP)

AI Academy — daraja va yo‘nalishni aniqlash (`/assessment`) hamda bosqichma-bosqich o‘quv yo‘l xaritasini (`/roadmap`) ko‘rish imkonini beruvchi veb-ilova.

## Talablar (Windows 11)

- **Windows 11**
- **Node.js** (LTS versiyasi tavsiya etiladi; `npm` uning bilan birga o‘rnatiladi)
- **Brauzer** (masalan, Microsoft Edge yoki Google Chrome)

Node.js o‘rnatilganini tekshirish uchun PowerShell’da quyidagi buyruqni bering:

```powershell
node -v
npm -v
```

## Ishga tushirish qadamlari

1. PowerShell’ni oching va loyiha papkasiga kiring:

   ```powershell
   cd C:\Projects\ai-academy
   ```

2. Kerakli kutubxonalarni o‘rnating:

   ```powershell
   npm install
   ```

3. Ishlab chiqish (development) serverini ishga tushiring:

   ```powershell
   npm run dev
   ```

## Brauzerda ochish manzili

Server ishga tushgach, brauzerni oching va quyidagi manzilga kiring:

- Bosh sahifa: `http://localhost:3000`
- Assessment sahifasi: `http://localhost:3000/assessment`
- Yo‘l xaritasi sahifasi: `http://localhost:3000/roadmap`

Serverni to‘xtatish uchun PowerShell oynasida **`Ctrl + C`** bosing.