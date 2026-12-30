# What we learned in Berkeley

- **The stadium is dug into a hillside.** The ground behind its eastern stands is as high as the top row, so the map's hill came up through the seats. `pits` in `place.json` cuts the ground open 4 m inside the rim. `node site/scripts/art/berkeley-memorial-stadium.mjs OUT.glb --ground` writes that cut.
- **Every model counts from its own ground,** read from the scan where its origin stands: the field for the stadium, the terrace in front of the main door for Doe Library. Give those spots with `--at`, not the middle of the outline.
- **The scan marks only ground and everything else.** Oaks lean over the houses in the hills, so `us-berkeley.mjs` sets `wooded`, and an infrared photo says where trees stand.
- **The map has 69,000 buildings, more than it may draw.** The smallest and farthest are joined into blocks. The campus keeps every outline.
- **Sather Gate is a point on OpenStreetMap,** not a building. Its model uses that point's id, and `gates` lets people walk through all three openings.
- **A gate at the end of a bridge needs deep foundations.** The creek's bank falls 1.5 m beside Sather Gate, so its stone goes 2.5 m into the ground.
