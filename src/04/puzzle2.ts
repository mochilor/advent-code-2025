function parseRow(row: string[], index: number): number {
  let result = 0;
  for (let n = index - 1; n < index + 2; n += 1) {
    if ((row[n] ?? '') === '@') {
      result += 1;
    }
  }

  return result;
}

export default function puzzle(input: string): number {
  const rows = [];
  let result = 0;

  input.split('\n').forEach((row: string) => {
    const newRow = [];
    row.split('').forEach((cell: string) => {
      newRow.push(cell);
    });
    rows.push(newRow);
  });

  function clean(): boolean {
    let run = false;
    rows.forEach((row: string[], rowIndex: number) => {
      row.forEach((cell: string, cellIndex: number) => {
        if (cell !== '@') {
          return;
        }

        let rolls = 0;
        const previousRow = rows[rowIndex - 1] ?? [];
        const nextRow = rows[rowIndex + 1] ?? [];
        rolls += parseRow(previousRow, cellIndex);
        rolls += parseRow([row[cellIndex - 1] ?? '.', row[cellIndex + 1] ?? '.'], 0);
        rolls += parseRow(nextRow, cellIndex);

        if (rolls < 4) {
          row[cellIndex] = '.';
          result += 1;
          run = true;
        }
      });
    });

    return run;
  }

  let run = true;

  while (run) {
    run = clean();
  }

  return result;
}
