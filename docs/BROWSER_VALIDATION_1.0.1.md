# Browser validation — v1.0.1

Source under test: Git blob `c1a7509f73b30570414ac587288317103acde8b1` (`techathome-room-view.js`).

Isolated Chrome 158 / Playwright Core 1.66.0 result: **26/26 PASS** at 390×844.

Covered behavior:

- source identity, 1.0.1 registration, phone-width layout and runtime-error check;
- denied unmatched HTTP, WebSocket and beacon probes;
- short tap produces exactly one existing light command;
- hold does not fire before 500 ms, then opens exactly one native `hass-more-info` event;
- hold release produces no toggle, `turn_off` or duplicate More Info event;
- movement above 10 px and scrolling cancel the gesture without a command;
- a relevant Home Assistant state update during hold preserves the valid gesture without duplication;
- switch tap and collective light-off behavior remain single-dispatch operations.

All backend operations were explicit mocks inside a disposable browser context. No Home Assistant instance or physical device was contacted. Separately, the integrator reported HT01–HT13 as PASS on 2026-12-15.
