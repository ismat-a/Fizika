# Fizika

## Qovluq quruluşu

```text
Fizika/
├── index.html, branches.html, timeline.html, topic.html, about.html
├── assets/
│   ├── css/style.css
│   └── js/
│       ├── search.js
│       ├── data.js
│       └── topics.js
└── content/
    ├── tedris-proqrami.txt
    └── Fizika_tedris_proqrami_riyaziyyat.txt
```

Səhifələr kök qovluqda, təqdimat və skript faylları `assets/`, tədris sənədləri isə `content/` qovluğundadır.

## Yeni dərs əlavə etmək

Proqramın mövzu siyahısının əsas mənbəyi `assets/js/topics.js`, mərhələ sırası və qeydlərinin mənbəyi `assets/js/data.js` faylıdır. Yeni mövzunu `TOPICS` siyahısına əlavə edin və onun ID-sini uyğun mərhələnin `topics` siyahısında qeyd edin. Hazır dərsin ünvanını mövzunun `lesson` sahəsinə yazın. `null` dəyəri ətraflı dərsin hələ hazırlanmadığını göstərir.

Proqramı yeniləmək üçün depo kökündə `node tools/build-program.mjs` işlədin. Bu əmr `branches.html` içində mərhələ naviqasiyasını və mövzu siyahısını yaradır. Yaranan HTML-i də Git-ə əlavə edin. Yayımdan əvvəl `node tools/build-program.mjs --check` ilə HTML-in məlumatlara uyğunluğunu yoxlayın. Sayt adi statik hostinqdə işləyir.

`content/topics/` hazır dərslərin əlavə metadata kataloqudur. Mövcud dərs mətni hələ `topic.html` daxilində saxlanılır.

1. Dərsin metadata faylını `content/topics/<id>.json` altında yaradın.
2. Faylı `content/topics/index.json` içində qeyd edin.
3. Ətraflı dərs üçün mövcud `topic.html` şablonundan istifadə edin.
4. Dəyişiklikdən əvvəl `node tools/validate-content.mjs` əmrini işlədin.

Metadata faylında ən azı `id`, `title`, `stage`, `objectives` və `status` sahələri olmalıdır. Dərsin məzmunu ilə interaktiv simulyasiya ayrı saxlanılır.

## Simulyasiya əlavə etmək

Hər simulyasiya `simulations/<id>/` altında müstəqil `index.html` və JavaScript faylı kimi yerləşdirilir. Hesablama, idarəetmə elementləri və qrafik ayrı funksiyalarda saxlanılır. Yeni simulyasiya dərsin metadata faylında `simulation` sahəsi ilə əlaqələndirilir.
