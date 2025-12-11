export default function puzzle(input: string): number {
  const tiles = input.split('\n').map((row) => row.split(',').map((tile) => parseInt(tile, 10)));

  const sizes = [];

  for (let n = 0; n < tiles.length; n += 1) {
    for (let nn = n + 1; nn < tiles.length; nn += 1) {
      const tile1 = tiles[n];
      const tile2 = tiles[nn];

      const distX = Math.abs(tile1[0] - tile2[0]) + 1;
      const distY = Math.abs(tile1[1] - tile2[1]) + 1;

      sizes.push(distX * distY);
    }
  }

  return Math.max(...sizes);
}
