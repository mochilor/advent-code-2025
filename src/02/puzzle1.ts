export default function puzzle(input: string): number {
  let result = 0;
  const ranges: string[] = input.split(',');
  ranges.forEach((range: string) => {
    const [start, end] = range.split('-');
    for (let n = parseInt(start, 10); n <= parseInt(end, 10); n += 1) {
      const current = n.toString();
      if (current.length % 2 === 0) {
        const firstHalf = current.slice(0, current.length / 2);
        const secondHalf = current.slice(current.length / 2);

        if (firstHalf === secondHalf) {
          result += n;
        }
      }
    }
  });

  return result;
}
