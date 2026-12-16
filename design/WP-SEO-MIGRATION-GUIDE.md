# Welton Hotel — Гайд по переносу SEO и скорости на WordPress (`weltonhotel.ru`)

Документ для разработчика и SEO-специалиста при переносе вёрстки из `design/` на продакшн WordPress (или другую CMS) без потери трафика и просадки PageSpeed / Core Web Vitals.

---

## 1. Что уже сделано в `design/` (переносить 1:1)

- **Изображения:** все 175 используемых фото и логотипов переведены в WebP (экономия ~84% веса), для всех 18 hero-баннеров созданы мобильные версии `*-m.webp` (14–103 КБ), в `assets/photos/og-cover.jpg` лежит OG-обложка `1200×630`.
- **LCP и CLS:** на всех 50 страницах проставлены точные `width`/`height` на каждом `<img>`, на hero-экранах используется `<picture>` + `<link rel="preload" as="image" ... fetchpriority="high">` с раздельными `media`-запросами для мобильных (`<= 820px`) и десктопа (`>= 821px`), на скрытых фото мега-меню и ниже первого экрана стоит `loading="lazy" decoding="async"`.
- **CSS / JS / шрифты:** собраны `style.min.css`, `berezki.min.css`, `script.min.js`, `room-data.min.js` (пробелы внутри `calc(...)` сохранены), шрифты Google Fonts грузятся неблокирующе (`media="print" onload="this.media='all'"` + `<noscript>`), все скрипты с `defer`.
- **Фавиконки:** `design/favicon.ico`, `assets/icons/favicon.svg`, `assets/icons/favicon-32.png`, `assets/icons/apple-touch-icon.png`.
- **Мета-теги и Schema.org:** на всех 50 страницах прописаны уникальные `meta description`, `og:*`, `twitter:card` и валидные JSON-LD (`Hotel`, `Restaurant`, `FAQPage`, `BreadcrumbList`).
- **Доступность:** добавлены `.skip-link`, `id="main"`, `aria-controls="site-menu"`, `aria-current="page"`.
- **Стейджинг-защита сохранена:** на всех 50 страницах оставлены `noindex, nofollow` и `Disallow: /` в `robots.txt`.

---

## 2. Что обязательно переключить при запуске на `weltonhotel.ru`

1. **Убрать `noindex`:** удалить 3 тега (`robots`, `googlebot`, `yandex` с `noindex, nofollow`) на всех индексируемых страницах. Оставить `<meta name="robots" content="noindex, follow">` (без `canonical`) только на служебных страницах (`404`, спасибо-страница, тестовый домен).
2. **Включить `canonical` и двуязычный `hreflang`** на каждой странице (для пары RU ↔ EN):
   ```html
   <link rel="canonical" href="https://weltonhotel.ru/rooms/">
   <link rel="alternate" hreflang="ru" href="https://weltonhotel.ru/rooms/">
   <link rel="alternate" hreflang="en" href="https://weltonhotel.ru/en/rooms/">
   <link rel="alternate" hreflang="x-default" href="https://weltonhotel.ru/rooms/">
   ```
   Также добавить `<meta property="og:url" content="https://weltonhotel.ru/...">` с чистым каноническим URL.
3. **Заменить `/robots.txt`:**
   ```txt
   User-agent: *
   Allow: /
   Disallow: /wp-admin/
   Allow: /wp-admin/admin-ajax.php

   Sitemap: https://weltonhotel.ru/sitemap.xml
   ```
4. **Сформировать чистый `/sitemap.xml`:** только `200 OK` индексируемые URL (без редиректов, `noindex`, архивов авторов и служебных страниц) с **реальными датами `lastmod`** (из даты изменения записи в WP, не обновлять ежедневно на «сегодня»).
5. **Очистить неиспользуемые медиафайлы перед выкладкой:** в `assets/` сейчас лежат архивные/тестовые файлы (включая старые `.png` в `assets/photos/gen/` и дубли `.jpg`). На прод достаточно переносить используемые `.webp`, `.svg`, PDF-меню, видео для блока соцсетей и `og-cover.jpg`.

---

## 3. WordPress `functions.php` (чистка `<head>`, скорость и SEO)

```php
<?php
// 1. Чистка мусора в <head>
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'rsd_link');
remove_action('wp_head', 'wp_shortlink_wp_head');
remove_action('wp_head', 'rest_output_link_wp_head');
remove_action('wp_head', 'wp_oembed_add_discovery_links');
remove_action('wp_head', 'feed_links', 2);
remove_action('wp_head', 'feed_links_extra', 3);

// 2. Отключить дефолтный wp-sitemap.xml (если отдаётся кастомный /sitemap.xml или Yoast/RankMath)
// add_filter('wp_sitemaps_enabled', '__return_false');

// 3. Отдавать 404 на неиспользуемые системные разделы (архивы авторов, внутренний поиск, RSS)
add_action('template_redirect', function () {
    if (is_admin()) return;
    if (is_search() || is_author() || is_feed() || isset($_GET['author']) || isset($_GET['s'])) {
        global $wp_query;
        if ($wp_query) $wp_query->set_404();
        status_header(404);
        nocache_headers();
        include locate_template('404.php');
        exit;
    }
}, 1);

// 4. Отключить неиспользуемые стили Gutenberg на фронте
add_action('wp_enqueue_scripts', function () {
    wp_dequeue_style('wp-block-library');
    wp_dequeue_style('wp-block-library-theme');
    wp_dequeue_style('global-styles');
    wp_dequeue_style('classic-theme-styles');
}, 20);

// 5. Подключать berezki.min.css и room-data.min.js ТОЛЬКО на нужных шаблонах
add_action('wp_enqueue_scripts', function () {
    $v = '20261216-seo1';
    wp_enqueue_style('welton-main', get_template_directory_uri() . '/assets/style.min.css', [], $v);
    wp_enqueue_script('welton-main', get_template_directory_uri() . '/assets/script.min.js', [], $v, true);

    if (is_page_template('page-restaurant.php')) {
        wp_enqueue_style('welton-berezki', get_template_directory_uri() . '/assets/berezki.min.css', ['welton-main'], $v);
    }
    if (is_singular('room') || is_page_template('page-room.php')) {
        wp_enqueue_script('welton-room-data', get_template_directory_uri() . '/assets/room-data.min.js', [], $v, true);
    }
});

// 6. Неблокирующая загрузка Google Fonts
add_filter('style_loader_tag', function ($html, $handle) {
    if (in_array($handle, ['welton-fonts'], true)) {
        $async = str_replace(["media='all'", 'media="all"'], ["media='print' onload=\"this.media='all'\"", 'media="print" onload="this.media=\'all\'"'], $html);
        return $async . '<noscript>' . $html . '</noscript>';
    }
    return $html;
}, 10, 2);

// 7. defer для скриптов темы
add_filter('script_loader_tag', function ($tag, $handle) {
    if (in_array($handle, ['welton-main', 'welton-room-data'], true) && strpos($tag, 'defer') === false) {
        return str_replace(' src=', ' defer src=', $tag);
    }
    return $tag;
}, 10, 2);
```

---

## 4. Apache `.htaccess` (выше `# BEGIN WordPress`)

```apache
<IfModule mod_rewrite.c>
RewriteEngine On

# Единый хост https://weltonhotel.ru (без http и www), не ломаем Let's Encrypt
RewriteCond %{REQUEST_URI} !^/\.well-known/acme-challenge/
RewriteCond %{HTTP:X-Forwarded-Proto} !=https [NC]
RewriteCond %{HTTPS} !=on [NC]
RewriteRule ^(.*)$ https://weltonhotel.ru/$1 [R=301,L]

RewriteCond %{REQUEST_URI} !^/\.well-known/acme-challenge/
RewriteCond %{HTTP_HOST} ^www\.weltonhotel\.ru$ [NC]
RewriteRule ^(.*)$ https://weltonhotel.ru/$1 [R=301,L]

# 301-редиректы со старых URL weltonhotel.ru (заполнить по срезу перед запуском)
# RewriteRule ^old-slug/?$ https://weltonhotel.ru/new-slug/ [R=301,L]

# Убираем .html (если остались старые ссылки)
RewriteRule ^(.+)\.html$ https://weltonhotel.ru/$1/ [R=301,L]
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json application/xml image/svg+xml
</IfModule>

<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType image/svg+xml "access plus 1 year"
ExpiresByType image/x-icon "access plus 1 year"
ExpiresByType font/woff2 "access plus 1 year"
ExpiresByType text/css "access plus 1 month"
ExpiresByType application/javascript "access plus 1 month"
ExpiresByType text/javascript "access plus 1 month"
</IfModule>

<IfModule mod_headers.c>
<FilesMatch "\.(?:webp|jpe?g|png|svg|ico|woff2)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\.(?:css|js)$">
Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
</IfModule>
```

---

## 5. Production-only аналитика (не загрязнять статистику со стейджинга)

```html
<script>
(function(){
  if (!/(^|\.)weltonhotel\.ru$/i.test(window.location.hostname)) return;
  // Инициализация Яндекс.Метрики (с теми же ID счётчика и целями форм, что на текущем сайте)
})();
</script>
```

---

## 6. Чеклист безопасного переезда с текущего `weltonhotel.ru`

1. **До смены DNS:** выгрузить текущий `sitemap.xml`, список всех трафиковых URL из Яндекс.Метрики / Вебмастера / GSC, теги `yandex-verification` и `google-site-verification`, ID счётчиков, названия целей и адреса доставки заявок форм.
2. **Карта редиректов:** максимально сохранить URL 1:1; для всех изменившихся или объединённых URL прописать прямой `301` без цепочек.
3. **Почта и DNS:** при смене A-записи не трогать существующие `MX` и `TXT` (`SPF`, `DKIM`, `DMARC`), чтобы корпоративная почта `info@weltonhotel.ru` и `sales@weltonhotel.ru` продолжила работать.
4. **Проверка в день запуска:**
   - Прогнать `urls.txt` (старые + новые URL): каждый должен вернуть `200` или один прямой `301 -> 200`, ноль `404` и ноль цепочек.
   - Убедиться, что нет `noindex`, а `/robots.txt` и `/sitemap.xml` отдают `200`.
   - Проверить PageSpeed Insights (Mobile + Desktop) на главной, странице номеров и ресторане.
   - Отправить тестовую заявку из каждой формы и проверить доставку + срабатывание целей в Метрике.
   - Отправить `/sitemap.xml` в Яндекс.Вебмастер и Google Search Console и 2 недели следить за отчётами «Индексирование / 404».
