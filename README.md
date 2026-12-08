# Fizika Yolu

Azərbaycan dilində statik fizika saytı: 16 mərhələ, 96 proqram mövzusu, ortaq dərs şablonu və maili atış simulyasiyası.

## Başlamaq

Node.js 22+ və Python 3 istifadə edin:

```sh
npm ci
npm run build
python3 -m http.server 3000 --bind 127.0.0.1
```

`http://localhost:3000/branches.html` ünvanını açın. `file://` ilə açmaq əvəzinə HTTP server istifadə edin; dərslər `fetch` ilə yüklənir. Statik hostinq üçün Node server lazım deyil.

## Məlumat mənbələri

- `assets/js/topics.js`: 96 proqram mövzusunun ID-si, adı, mərhələsi və riyaziyyat tələbləri.
- `assets/js/data.js`: mərhələ sırası və qeydləri.
- `content/topics/index.json`: dərslərin metadata yolları və `draft`/`published` statusu.
- `content/topics/<id>.json`: başlıq, xülasə, mərhələ ID-si, çətinlik (1–5), müsbət tam dəqiqə sayı, məqsədlər, ilkin biliklər, Markdown yolu, simulyasiya və sınav.
- `content/topics/<id>.md`: dərs mətni; Markdown və sanitizasiya olunan HTML cədvəlləri dəstəklənir.
- `topic.html` və `assets/js/lesson.js`: bütün dərslər üçün eyni şablon və yükləyici.

`npm run build` kataloqdakı yalnız yayımlanmış dərslərin başlıqlarını və bağlantılarını `branches.html` səhifəsinə yazır. Köhnə ayrıca `lesson` sahəsi yoxdur. Dərs URL-i `topic.html?id=movzu-010` formasındadır; ID verilmədikdə əvvəlki ünvanla uyğunluq üçün ölçmə dərsi açılır.

## Yeni dərs: qaralamadan yayıma

1. Mövcud proqram bəndi üçün `node tools/new-lesson.mjs movzu-011` işlədin. Əmr metadata, Markdown və kataloq qeydini `draft` statusunda yaradır; mövcud dərsi əvəz etmir. Yeni proqram bəndi əlavə edirsinizsə əvvəlcə `topics.js` və uyğun mərhələnin `topics` siyahısını yeniləyin.
2. Yaranan `.json` və `.md` fayllarındakı nümunə mətnləri tamamlayın. İşlək nümunələr: `movzu-010` (ölçmə və HTML cədvəlləri), `movzu-029` (Markdown və simulyasiya). `quiz.answer` sıfırdan başlayan variant indeksidir.
3. Lokal serverdə `http://localhost:3000/topic.html?id=movzu-011&preview=1` ilə qaralamanı yoxlayın. Önizləmə yalnız localhost/loopback ünvanlarında açılır. Adi dərs səhifəsi qaralamanın yayımlanmadığını bildirir; proqram ona bağlantı vermir. Statik serverdə qaralama faylları məxfi deyil; həssas məzmun saxlamayın.
4. Dərsin faktlarını, düsturları, vahidləri, nümunəni, mobil görünüşü və sınavın doğru/yanlış cavablarını nəzərdən keçirin. `npm run validate` işlədin.
5. Hazır olduqda həm metadata, həm kataloq qeydində `status` dəyərini `published` edin. `npm run build` işlədin.
6. Aşağıdakı yoxlamaları işlədin, yaranan `branches.html` daxil olmaqla dəyişiklikləri commit edib GitHub-a göndərin. Statik hostinq kökü depo kökü olmalıdır; `content/`, `assets/` və `simulations/` qovluqlarını da yayımlayın.

## Yoxlama

```sh
npm run check
npx playwright install chromium
npm run test:e2e
```

Mövcud Chromium istifadə etmək üçün:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e
```

`check` sahə tiplərini, unikal ID/yolları, kataloq uyğunluğunu, mərhələ və fayl istinadlarını, simulyasiyanın geri bağlantısını, statusları, sınav indekslərini və yaradılmış HTML-in aktuallığını yoxlayır. Fizika testləri istinad nəticələrini, enerji qorunmasını, enmə/zirvə nöqtələrini, bucaq simmetriyasını və sərhəd qiymətlərini yoxlayır. Brauzer testləri masaüstü və 390 px mobil görünüşdə axtarış, dərs, sınav, simulyasiya, xəta/təkrar cəhd və yeni dərsin qaralama/yayım axınını yoxlayır.

## Simulyasiya

`simulations/projectile/physics.js` DOM-dan asılı olmayan SI hesablamalarıdır; `simulation.js` idarəetmə və canvas çəkilişidir. Modeldə hava müqaviməti yoxdur, g = 9,81 m/s² sabitdir və başlanğıc/enmə hündürlükləri eynidir. Düsturlar və miqyasın avtomatik dəyişməsi simulyasiya səhifəsində izah edilir.

Dərs metadata-sında `simulation` ya `null`, ya da aşağıdakı obyekt olmalıdır:

```json
{"path":"simulations/projectile/index.html","title":"Maili atış simulyasiyası"}
```

Simulyasiyadan uyğun `topic.html?id=<id>` dərsinə geri bağlantı verin.

## Kitabxanalar

Markdown üçün Marked, təhlükəsiz HTML üçün DOMPurify lokal `assets/vendor/` fayllarından işləyir; CDN tələb olunmur. Versiyalar `package-lock.json` ilə sabitlənir, lisenziyalar vendor qovluğundadır. Asılılıqları yenilədikdə `node_modules/marked/lib/marked.esm.js` və `node_modules/dompurify/dist/purify.es.mjs` fayllarını müvafiq `marked.js` və `purify.js` adları ilə yenidən köçürün və testləri işlədin.

## Mexanika — ilk 10 dərs

`branches.html#mechanics` bölməsində VII–X sinif proqramından seçilən sıra verilir: sıxlıq (012), hərəkət (013), qüvvələr (014), təzyiq və üzmə (015), iş və enerji (016), kinematika qrafikləri (023), Nyuton qanunları (024), impuls və enerji qorunması (025), rəqs və dalğalar (026), maili atış (029). Hazırlıq mərhələsinin ümumi təbiət mövzuları bu onluğa daxil deyil. Ardıcıllıq `assets/js/mechanics.js` ilə idarə olunur; dərslərdə əvvəlki/növbəti keçidləri var.

Hər dərsdə izahlar, düsturların tətbiq şərtləri, həll edilmiş nümunələr, açılan cavablarla üç müstəqil çalışma və interaktiv yoxlama sualı mövcuddur. Dörd orijinal SVG sxem `assets/images/mechanics/` altında saxlanılır: hərəkət qrafikləri, qüvvə diaqramı, dalğa və maili atış. Bunlar foto deyil, riyazi modellərdən hazırlanmış tədris illüstrasiyalarıdır; xarici şəkil və ya CDN tələb olunmur. Şəkillərin alternativ mətnləri dərslərin Markdown fayllarındadır.
