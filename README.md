# Cucumber_Test

Contoh proyek kecil untuk menjalankan Cucumber (Gherkin) dengan JavaScript.

Repository: https://github.com/vinnn99/Cucumber_Test

## Prasyarat

- Node.js (v14+ direkomendasikan) dan `npm`

## Instalasi

Jalankan dari root proyek:

```powershell
Set-Location 'C:\Users\vince\OneDrive\Documents\Project VScode\Cucumber'
npm install
```

## Menjalankan tes Cucumber

- Jalankan semua fitur:

```powershell
npx cucumber-js
```

- Jalankan lewat npm script (`package.json` sudah berisi `cucumber`):

```powershell
npm run cucumber
```

- Jalankan satu file fitur:

```powershell
npx cucumber-js features\\login.feature
```

- Jalankan satu scenario menggunakan nomor baris (contoh jika scenario mulai di baris 3):

```powershell
npx cucumber-js features\\login.feature:3
```

- Jalankan scenario berdasarkan tag (mis. `@smoke`):

```powershell
npx cucumber-js --tags "@smoke"
```

Catatan: saat menjalankan lewat `npm run`, jika ingin meneruskan argumen ke `cucumber-js`, tambahkan `--` sebelum argumen:

```powershell
npm run cucumber -- --tags "@smoke"
```

## Struktur proyek

- `features/` — file `.feature` Gherkin
- `features/step_definitions/` — step definitions JavaScript
- `package.json` — dependensi dan script

## Menjalankan di CI

Anda bisa menambahkan workflow GitHub Actions untuk menjalankan `npm ci` dan `npx cucumber-js` pada push/PR.

Jika Anda mau, saya bisa menambahkan file workflow contoh yang menjalankan tes di Windows/Linux.

## Lisensi

Tidak ada lisensi tertentu (sesuaikan sesuai kebutuhan).
