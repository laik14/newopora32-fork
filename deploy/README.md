# Настройка gzip/Brotli

В репозитории подготовлены конфиги для двух распространённых вариантов хостинга:

- **Apache / LiteSpeed** — корневой файл `.htaccess` уже содержит `mod_deflate`, `mod_brotli` и кэширование статики. Достаточно выложить его вместе с сайтом.
- **Nginx** — скопируйте содержимое `deploy/nginx-gzip-brotli.conf` в соответствующий `server { ... }` вашего конфига и перезагрузите nginx (`nginx -t && systemctl reload nginx`). Для Brotli нужен установленный модуль `ngx_brotli`; если его нет — закомментируйте блок `brotli ...`.
- **GitHub Pages** — собственная настройка сжатия недоступна; CDN GitHub Pages отдаёт статику со сжатием автоматически.

Проверка после публикации:

```bash
curl -I -H "Accept-Encoding: gzip, br" https://narcolog-vozrogdenie.ru/
# в ответе ожидается: content-encoding: br или gzip
```
