export default function puzzle(input: string): number {
  const steps: string[] = input.split('\n');
  let current = 50;
  let result = 0;

  steps.forEach((step: string) => {
    const direction: string = step.slice(0, 1);
    const value: number = parseInt(step.slice(1), 10);
    const previous = current;

    if (direction === 'L') {
      current -= value;
    } else {
      current += value;
    }

    for (let n = previous; n !== current; n += previous > current ? -1 : 1) {
      if (n % 100 === 0) {
        result += 1;
      }
    }
  });

  return result;
}
