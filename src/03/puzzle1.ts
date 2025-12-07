export default function puzzle(input: string): number {
  let result = 0;
  const banks = input.split('\n');
  banks.forEach((bank: string) => {
    const pairs = [];
    const batteries = bank.split('');

    for (let n = 0; n < batteries.length; n += 1) {
      for (let nn = n + 1; nn < batteries.length; nn += 1) {
        pairs.push(parseInt(`${batteries[n]}${batteries[nn]}`, 10));
      }
    }

    result += Math.max(...pairs);
  });

  return result;
}
