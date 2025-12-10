export default function puzzle(input: string): number {
  const rows = input.split('\n');
  let currentPositions = [
    rows[0].indexOf('S'),
  ];

  let result = 0;

  rows.forEach((row) => {
    const newPositions = [];
    currentPositions.forEach((currentPosition) => {
      if (row[currentPosition] === '^') {
        result += 1;
        newPositions.push(currentPosition - 1);
        newPositions.push(currentPosition + 1);
      } else {
        newPositions.push(currentPosition);
      }
    });

    currentPositions = [];
    newPositions.forEach((newPosition) => {
      if (!currentPositions.includes(newPosition)) {
        currentPositions.push(newPosition);
      }
    });
  });

  return result;
}
