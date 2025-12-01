export default function puzzle(input: string): number {
  const steps: string[] = input.split('\n');
  let current = 50;
  let result = 0;

  steps.forEach((step: string) => {
    const direction: string = step.slice(0, 1);
    const value: number = parseInt(step.slice(1), 10) % 100;

    if (direction === 'L') {
      current -= value;
    } else {
      current += value;
    }

    if (current === 100 || current === 0) {
      current = 0;
      result += 1;
    } else if (current < 0) {
      current += 100;
    } else if (current > 100) {
      current -= 100;
    }
  });

  return result;
}
