// This solution fails with a RangeError: Maximum call stack size exceeded :(

const validTiles: string[] = [];
let validTilesBoundaries: string[] = [];

/**
 * Recursive function to fill the are of valid tiles (Boundary Fill Algorithm)
 */
function move(x: number, y: number): void {
  const tile = `${x},${y}`;
  if (validTilesBoundaries.includes(tile) || validTiles.includes(tile)) {
    return;
  }

  validTiles.push(tile);

  move(x - 1, y);
  move(x, y - 1);
  move(x + 1, y);
  move(x, y + 1);
}

/**
 * Find a suitable starting point for the move function. It returns one tile in a top right corner.
 * Then, we need to move down and left.
 */
function findStartingTile(): [number, number] {
  let maxX = 0;
  let maxY = 0;

  validTilesBoundaries.forEach((tileString) => {
    const [tileX, tileY] = tileString.split(',').map((value) => parseInt(value, 10));
    if (tileX > maxX && tileY > maxY) {
      maxX = tileX;
      maxY = tileY;
    }
  });

  return [maxX - 1, maxY + 1];
}

export default function puzzle(input: string): number {
  const tiles = input.split('\n');

  tiles.forEach((tile, index) => {
    const nextTile = tiles[index + 1] ?? tiles[0];

    validTilesBoundaries.push(tile);

    const [tileX, tileY] = tile.split(',').map((value) => parseInt(value, 10));
    const [nextTileX, nextTileY] = nextTile.split(',').map((value) => parseInt(value, 10));

    let diffX = Math.abs(tileX - nextTileX);
    while (diffX > 0) {
      diffX -= 1;
      const maxTileX = Math.max(...[tileX, nextTileX]);
      const newTileX = maxTileX - diffX;
      if (newTileX !== maxTileX) {
        validTilesBoundaries.push(`${maxTileX - diffX},${tileY}`);
      }
    }

    let diffY = Math.abs(tileY - nextTileY);
    while (diffY > 0) {
      diffY -= 1;
      const maxTileY = Math.max(...[tileY, nextTileY]);
      const newTileY = maxTileY - diffY;
      if (newTileY !== maxTileY) {
        validTilesBoundaries.push(`${tileX},${maxTileY - diffY}`);
      }
    }
  });

  // Remove duplicates
  validTilesBoundaries = [...new Set(validTilesBoundaries)];

  // Fill valid tiles
  const startingTile = findStartingTile();
  move(startingTile[0], startingTile[1]);
  validTiles.push(...validTilesBoundaries);

  const tilesAsArrays = tiles.map((row) => row.split(',').map((tile) => parseInt(tile, 10)));

  const sizes = [];

  for (let n = 0; n < tilesAsArrays.length; n += 1) {
    for (let nn = n + 1; nn < tilesAsArrays.length; nn += 1) {
      const tile1 = tilesAsArrays[n].join(',');
      const tile2 = tilesAsArrays[nn].join(',');
      const tile3 = `${tilesAsArrays[n][0]},${tilesAsArrays[nn][1]}`;
      const tile4 = `${tilesAsArrays[nn][0]},${tilesAsArrays[n][1]}`;

      if (
        !validTiles.includes(tile1)
        || !validTiles.includes(tile2)
        || !validTiles.includes(tile3)
        || !validTiles.includes(tile4)
      ) {
        continue;
      }

      const distX = Math.abs(tilesAsArrays[n][0] - tilesAsArrays[nn][0]) + 1;
      const distY = Math.abs(tilesAsArrays[n][1] - tilesAsArrays[nn][1]) + 1;

      sizes.push(distX * distY);
    }
  }

  return Math.max(...sizes);
}
