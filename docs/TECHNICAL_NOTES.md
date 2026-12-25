# Technical notes

## Runtime components
- **watchdog_widget.py** contains the Tkinter UI, Windows foreground-title monitoring, local heuristic scanner, review state and HTTP API. It reads `data/skit004_dataset.json` and binds to loopback only.
- **index.html** with `posts.js` and `js/chatbot.js` provides the main dashboard.
- **js/detectors.js** and **js/engine.js** contain the modular JavaScript demonstration scoring pipeline; its thresholds differ from the desktop scanner.
- **youtube_shorts_demo.html** is a separate simulated experience.
- The bundled examples and test titles are synthetic; no live social-media feed is ingested.

## Local service routes
| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/threats` | Read session scan and threat state |
| POST | `/api/scan` | Submit scan text to the local scorer |
| POST | `/api/review` | Record a human review decision |

The server also serves approved static dashboard assets. The POST routes validate request data. The service is intended for localhost only, not deployment as a public API.

## Desktop workflow
1. The widget starts with monitoring paused.
2. A user deliberately enables monitoring for a public YouTube page.
3. Eligible foreground titles are evaluated by local rules. Public oEmbed metadata may be fetched when a video ID is found.
4. The scorer returns heuristic evidence, risk signals and a score. A score above 75 triggers an alert.
5. Human review can change review state; session records are not a persistent evidence database.

The Skip action attempts to focus the previously detected YouTube window and scroll once; Windows may prevent focus changes. Delayed metadata results are discarded when the original window/title is no longer active.

## Development considerations
- Keep example content synthetic and do not include personal identifiers, tokens or credentials.
- Test both suspicious patterns and benign/awareness content.
- Treat score thresholds and dataset coverage as prototype design choices, not measured accuracy.
- Do not run the service on an external interface without a separate security and privacy review.
