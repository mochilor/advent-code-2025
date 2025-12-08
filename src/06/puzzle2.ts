export default function puzzle(input: string): number {
  const rows = input.split('\n');
  const symbolsRow = rows.pop().split('');

  const columnPositions = [];
  symbolsRow.forEach((symbolRow, index) => {
    if (symbolRow !== ' ') {
      columnPositions.push(index);
    }
  });

  const sortedNumbers: string[][][] = new Array(columnPositions.length);

  for (let n = 0; n < columnPositions.length; n += 1) {
    sortedNumbers[n] = [];
    rows.forEach((row) => {
      sortedNumbers[n].push(
        row.slice(
          columnPositions[n],
          (columnPositions[n + 1] ?? row.length + 1) - 1,
        )
          .replaceAll(/\s/g, '.')
          .split('')
          .reverse(),
      );
    });
  }

  const symbols = symbolsRow.filter((symbol) => symbol !== ' ');
  const finalNumbers = [];

  symbols.forEach((symbol, index) => {
    finalNumbers[index] = [];
    const numbers = sortedNumbers[index];
    const maxLength = numbers[0].length;
    for (let n = 0; n < maxLength; n += 1) {
      numbers.forEach((numberString) => {
        if (finalNumbers[index][n] === undefined) {
          finalNumbers[index][n] = '';
        }
        const currentNumber = numberString.shift();
        if (currentNumber !== '.') {
          finalNumbers[index][n] += currentNumber;
        }
      });
    }
  });

  let result = 0;

  finalNumbers.forEach((finalNumbersList: string[], index) => {
    const parsedFinalNumbers = finalNumbersList.map(
      (numberString: string) => parseInt(numberString, 10),
    );
    result += parsedFinalNumbers.reduce((accumulator, current) => {
      const symbol = symbols[index];
      return symbol === '+' ? accumulator + current : accumulator * current;
    });
  });

  return result;
}
