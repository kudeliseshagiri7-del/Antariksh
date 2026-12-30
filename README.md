# Antariksh

Explore the Solar System, stars and galaxies in 3D.
Ask Budugu a question or follow the eclipse lessons in Telugu.

## Run on Windows

1. Open the project folder in VS Code.
2. Open a PowerShell terminal.
3. Run `python start.py` with Python 3.
4. Use the address printed in the terminal if the browser does not open.
5. Press Ctrl+C to stop the server.

You can also double-click `Start.cmd` or open `index.html` directly.
The project uses local assets and requires no npm install.

## Find the code

| File | Purpose |
| --- | --- |
| index.html | Page layout, controls and the Budugu logo |
| style.css | Colours, spacing and mobile layout |
| app.js | Lessons, textures, 3D scenes, camera and animations |
| start.py | Local server |
| Start.cmd | Windows launcher |
| maps/ | Textures used in the 3D views |
| photo/ | Reference photographs |

## Edit the lessons

Search for these names in `app.js` using Ctrl+F.

- `const data` contains the planet and moon lessons.
- `const extraStars` contains the star catalogue.
- `const qa` contains eclipse questions.
- `buildBuduguPage` returns the chatbot HTML used inside an iframe.
- `const library` contains bilingual questions, keywords and answers.

The chatbot template is embedded so that offline use and the existing
Git sync script continue to work. Escape nested backticks and JavaScript
interpolation markers when adding code inside the template.

## Check changes

- Open Earth and switch between the 3D and photo views.
- Open Eclipses and test both eclipse types at Peak.
- Open Budugu and ask a question from the 50 Q&A menu.

## Credits and scope

The object panels include image credits and source links.
The animations illustrate the concepts using adjusted sizes, distances
and speeds. The atlas includes selected moons and stars.
Three.js is distributed with its original MIT license in LICENSE-three.txt.
