# Design Library

Style options for different kinds of websites, written to fit the Made by Joseph rules.

| Open this | To |
| :--- | :--- |
| `SITE-TYPES.md` | Pick a kind of site and get three options |
| `directions/` | Read one direction in full, with colors, fonts and layout |
| `preview/index.html` | See all fifteen as sample homepages |
| `CATALOG.md` | Browse the 134 brand studies behind them |

## Commands
Needs Node 18 or newer. Nothing to install.

```bash
node design-library/tools/reference.mjs ferrari            # read one study
node design-library/tools/reference.mjs --find "hairline"  # search all of them
node design-library/tools/build.mjs                        # rebuild after an edit
node design-library/tools/build.mjs --check                # test contrast, links and freshness
```

## Changing a direction
Edit `directions.mjs`, then run `build.mjs`. The files in `directions/`, `SITE-TYPES.md`, `CATALOG.md` and `preview/index.html` are generated, so edits made there are overwritten. A new direction also needs a sample drawn in `preview/template.html`.

## Where it comes from
The studies are from [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md), used under the MIT license in `source/LICENSE-awesome-design-md`. The directions, menu and samples are Made by Joseph work. The companies studied are not connected to this studio, and their names, logos and fonts belong to them.
