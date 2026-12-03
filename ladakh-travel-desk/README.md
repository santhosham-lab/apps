# Ladakh Travel Desk

A standalone, dependency-free travel dashboard in this folder. It is deliberately isolated from the repository root and existing apps.

## Features
- Live current conditions and short hourly forecast for Leh via Open-Meteo.
- Road-status board with explicit **Unverified** default and user-entered, timestamped reports.
- Local fuel availability notes and trip reminders.
- No backend, API key, build step, or package installation.

## Important limitations
- Road closures and fuel availability are **not** supplied by a verified live feed. Check the linked official sources and call ahead before travel. Local notes are stored only in the browser/device used to enter them.
- Browser reminders only fire while the page is open; browser notification permission is optional.
- Weather requires an internet connection.

## Run
Open `index.html` in a browser or serve this folder as a static site. If GitHub Pages is enabled for the parent repository, the folder can be opened at `/ladakh-travel-desk/` on that Pages site.

## Sources
- Open-Meteo: https://open-meteo.com/
- Leh District: https://leh.nic.in/
- UT Ladakh: https://ladakh.nic.in/
- Border Roads Organisation: https://www.bro.gov.in/
- IndianOil station locator: https://locator.iocl.com/
