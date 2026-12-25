

Веб-приложение для заполнения сопроводов в лабораторию  с телефона (iPhone и Android).
Форма заполняется в браузере, PDF собирается прямо на телефоне по шаблону и отправляется через «Поделиться» (Telegram и др.).
Данные никуда не отправляются — черновик хранится только в телефоне.



## Размещение на GitHub Pages
1. github.com → New repository → имя `evolink-forms` → Public → Create repository.
2. «uploading an existing file» → перетащить ВСЁ содержимое этой папки (index.html, sw.js, manifest.webmanifest, папки lib, assets, icons) → Commit changes.
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, / (root) → Save.
4. Через 1–2 минуты адрес: `https://<ваш-логин>.github.io/evolink-forms/`

## Установка на телефон
- iPhone: открыть адрес в Safari → «Поделиться» → «На экран “Домой”».
- Android: открыть в Chrome → ⋮ → «Добавить на главный экран».
После установки работает без интернета.

## Обновление
Заменить файлы в репозитории и увеличить `VERSION` в `sw.js` (например `sopr-v7`) — телефоны подтянут новую версию при следующем запуске с интернетом.

## Шаблоны
`assets/tpl_zay.pdf`, `tpl_sero.pdf`, `tpl_pcr.pdf` (v7), `tpl_bak.pdf` (v6) — заполняемые PDF-шаблоны (поля AcroForm). Серология: Имена полей: nomer, data_sopr, hozyaystvo, shifr, kit_*, r1..r20_{korp,vid,voz,dat,prob,h5,h9,g2,g7,eds,ifa_*}, itogo_prob, vak_prilozh, vak_net, v1..v5_{vozr,vak,proizv,sprey,voda,inek,glaz,data}, kontakt, primech, fio.
Шрифт `assets/carlito.ttf` (Carlito, SIL OFL) — подмножество латиница+кириллица.
