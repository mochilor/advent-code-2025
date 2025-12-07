export default function puzzle(input: string): number {
  const [fresh, available] = input.split('\n\n');
  const freshRange = fresh.split('\n');

  let freshCount = 0;

  available.split('\n').map((id: string) => parseInt(id, 10)).forEach((availableId: number) => {
    for (let n = 0; n < freshRange.length; n += 1) {
      const range = freshRange[n];
      const [start, end] = range.split('-').map((a: string) => parseInt(a, 10));
      if (availableId >= start && availableId <= end) {
        freshCount += 1;
        break;
      }
    }
  });

  return freshCount;
}
