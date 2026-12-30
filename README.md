# RimTUB Docs

Это репозиторий исходного кода [документации RimTUB](https://docs.rimtub.app). Сайт построен на Docusaurus. Исходный код самого RimTUB находится в [RimTUB/RimTUB](https://github.com/RimTUB/RimTUB).

## Где найти исходные файлы

| Что нужно изменить | Где искать |
| --- | --- |
| Актуальные страницы на английском | [`docs/`](./docs/) |
| Переводы актуальных страниц на русский | [`i18n/ru/docusaurus-plugin-content-docs/current/`](./i18n/ru/docusaurus-plugin-content-docs/current/) |
| Страницы предыдущих версий | [`versioned_docs/`](./versioned_docs/) и [`i18n/ru/docusaurus-plugin-content-docs/`](./i18n/ru/docusaurus-plugin-content-docs/) |
| История изменений | [`changelog/`](./changelog/) и [`i18n/ru/docusaurus-plugin-content-docs-changelog/current/`](./i18n/ru/docusaurus-plugin-content-docs-changelog/current/) |
| Навигация и настройки сайта | [`sidebars.js`](./sidebars.js), [`docusaurus.config.js`](./docusaurus.config.js) |
| Главная страница и стили | [`src/pages/`](./src/pages/), [`src/css/`](./src/css/) |
| Изображения и домен | [`static/`](./static/) |

При исправлении страницы обновляйте обе языковые версии. Для новой страницы задайте постоянный `id` и `slug`, добавьте её в `sidebars.js` и создайте русский перевод по тому же относительному пути. Не меняйте адреса и якоря существующих страниц без необходимости: на них могут вести внешние ссылки. Архивные версии редактируйте только если исправление относится именно к ним.

## Ошибки и предложения

Нашли ошибку в документации или хотите предложить улучшение? [Создайте issue](https://github.com/RimTUB/Documentation/issues) или [откройте pull request](https://github.com/RimTUB/Documentation/pulls). В описании укажите страницу и, если возможно, предложите исправленный текст. Для изменений документации приложите переводы на оба языка.

## Локальный запуск

Установите Node.js 22 или новее. В корне репозитория выполните:

```bash
npm ci
npm run start
```

Откройте адрес, который покажет Docusaurus. Для просмотра русской версии отдельно запустите `npm run start:ru` вместо `npm run start`.

Перед pull request проверьте production-сборку обоих языков и существующие адреса:

```bash
npm run build
node scripts/verify.mjs
node scripts/verify-new-examples.mjs
```

`npm run build` также проверяет внутренние ссылки и якоря. Для локального просмотра собранного сайта выполните `npm run serve`.

## Версии, переводы и Changelog

Актуальные страницы находятся в `docs/`, их русский перевод — в `i18n/ru/docusaurus-plugin-content-docs/current/`. Каталоги `versioned_docs/` и соответствующие каталоги `i18n/ru/` содержат отдельные версии документации. Чтобы зафиксировать текущую документацию перед работой над следующим релизом, выполните `npm run docs:version -- НОМЕР`, затем скопируйте текущие русские переводы в каталог новой версии и проверьте сборку. Docusaurus не копирует переводы этой командой автоматически.

Запись о выпуске добавляйте отдельным Markdown-файлом в `changelog/` и переводите в `i18n/ru/docusaurus-plugin-content-docs-changelog/current/`. Указывайте только подтверждённые версии, даты и изменения.

Поиск работает локально: индекс для каждого языка создаётся при сборке, внешний API не нужен.

## Публикация

[GitHub Actions workflow](./.github/workflows/deploy.yml) при push в `main` или ручном запуске устанавливает зависимости через `npm ci`, собирает оба языка, проверяет маршруты и загружает результат в GitHub Pages. Домен `docs.rimtub.app` задаётся в [`static/CNAME`](./static/CNAME). Перед первым запуском убедитесь, что в настройках репозитория GitHub Pages источником публикации выбран **GitHub Actions**. DNS менять не требуется.
