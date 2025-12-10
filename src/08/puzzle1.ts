type Box = {
  id: number,
  x: number,
  y: number,
  z: number,
};

type Distance = {
  from: number,
  to: number,
  value: number,
};

export default function puzzle(input: string, maxConnections: number): number {
  const boxes: Box[] = input.split('\n').map((row, index) => {
    const data = row.split(',').map((value) => parseInt(value, 10));
    return {
      id: index,
      x: data[0],
      y: data[1],
      z: data[2],
    };
  });

  let circuits: number[][] = [];
  const distances: Distance[] = [];

  for (let n = 0; n < boxes.length; n += 1) {
    const box = boxes[n];
    for (let nn = n + 1; nn < boxes.length; nn += 1) {
      const anotherBox = boxes[nn];
      const distX = Math.abs(box.x - anotherBox.x) ** 2;
      const distY = Math.abs(box.y - anotherBox.y) ** 2;
      const distZ = Math.abs(box.z - anotherBox.z) ** 2;

      distances.push({
        from: n,
        to: nn,
        value: Math.sqrt(distX + distY + distZ),
      });
    }
  }

  distances.sort((a: Distance, b: Distance) => a.value - b.value);
  const shortestDistances = distances.slice(0, maxConnections);

  function unifyCircuits(boxId: number): void {
    const foundIn = [];
    for (let n = 0; n < circuits.length; n += 1) {
      if (circuits[n].includes(boxId)) {
        foundIn.push(n);
      }
    }

    if (foundIn.length === 1) {
      return;
    }

    circuits[foundIn[0]].push(...circuits[foundIn[1]]);
    circuits[foundIn[0]] = [...new Set(circuits[foundIn[0]])];
    delete circuits[foundIn[1]];

    // Reset indexes after deleting
    circuits = circuits.filter((id) => id);
  }

  shortestDistances.forEach((distance: Distance) => {
    for (let n = 0; n < circuits.length; n += 1) {
      if (circuits[n].includes(distance.to) && !circuits[n].includes(distance.from)) {
        circuits[n].push(distance.from);
        unifyCircuits(distance.from);
        return;
      }
      if (circuits[n].includes(distance.from) && !circuits[n].includes(distance.to)) {
        circuits[n].push(distance.to);
        unifyCircuits(distance.to);
        return;
      }
      if (circuits[n].includes(distance.from) && circuits[n].includes(distance.to)) {
        return;
      }
    }

    circuits.push([
      boxes[distance.to].id,
      boxes[distance.from].id,
    ]);
  });

  circuits.sort((a, b) => b.length - a.length);

  return circuits[0].length * circuits[1].length * circuits[2].length;
}
