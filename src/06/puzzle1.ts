export default function puzzle(input: string): number {
  const rows = input.split('\n');
  const symbols = rows.pop().split(/\s+/g).filter((symbol) => symbol !== '');
  const numbers = rows.map((row) => row.split(/\s+/g).filter((symbol) => symbol !== ''));

  const sortedNumbers = [];

  for (let n = 0; n < numbers[0].length; n += 1) {
    sortedNumbers[n] = [];
    numbers.forEach((numberRow) => {
      sortedNumbers[n].push(parseInt(numberRow[n], 10));
    });
  }

  let result = 0;

  sortedNumbers.forEach((sortedNumberList: number[], index) => {
    result += sortedNumberList.reduce((accumulator, current) => {
      const symbol = symbols[index];
      return symbol === '+' ? accumulator + current : accumulator * current;
    });
  });

  return result;
}
