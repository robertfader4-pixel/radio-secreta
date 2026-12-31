# Тајни талас

Radio privada de Luis para aprender idiomas escuchando. Primera estación: **serbio** (`sr/`). Después: checo (`cs/`), con el mismo esquema.

- `sr/index.html` + `sr/sr.css` — página de la estación (conduce Natasha, de «La hora salvaje»). Botón para alternar la interfaz entre serbio y español.
- `stations/sr/station.json` — nombre, grilla, reglas (textos en serbio).
- `stations/sr/i18n.json` — textos de la interfaz, programas y títulos en español.
- `stations/sr/translations.json` — títulos de los temas en serbio.
- `catalog/music.json` — canciones en serbio (`worldLang: "sr"`) + instrumentales de Luis (`worldLang: "instr"`). El audio no se copia: `src` apunta a los sitios de música de Luis.
- `catalog/podcasts.json` — lecciones y cuentos (`lang: "sr"`), con explicación en español.
- `audio/spots/` — spots. El de Natasha suena cada 10 minutos, entre tema y tema (`spots` en `stations/sr/station.json`).
- `node tools/build-schedule.mjs sr` — regenera `stations/sr/schedule.json` y `schedule.md` (no editarlos a mano).

Secreta: solo está enlazada con [Radio Maschera](https://github.com/robertfader4-pixel/radiomaschera) (un botón en cada una para pasar a la otra), `noindex` y `robots.txt` cerrado. Sin contador de oyentes.

## Sumar el checo

1. Copiar `stations/sr/` a `stations/cs/` y `sr/` a `cs/` (cambiar `data-station`, nombre, `lang: "cs"`, textos en checo).
2. Canciones checas con `worldLang: "cs"`; en `stations/cs/station.json` → `music.worldLangs: ["cs", "instr"]`, `podcasts.langs: ["cs"]`.
3. `node tools/build-schedule.mjs cs` y agregar el enlace en `index.html` de la raíz.

## Estilos

`sr/teme.js` + `sr/teme.css`: selector con 5 estilos serbios (Вез, Манастир, Кафана, Пиротски ћилим, Нови Београд). El elegido queda guardado en el navegador (`tt-tema`).
