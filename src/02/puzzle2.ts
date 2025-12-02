function arrayIsInvalid(idAsArray: string[]): boolean {
  return idAsArray.every((value: string) => value === idAsArray[0]);
}

function idIsInvalid(id: number): boolean {
  const idAsString = id.toString();

  for (let nn = 1; nn <= idAsString.length / 2; nn += 1) {
    const regExp = new RegExp(String.raw`.{1,${nn}}`, 'g');
    const asArray = idAsString.match(regExp);
    if (arrayIsInvalid(asArray)) {
      return true;
    }
  }

  return false;
}

export default function puzzle(input: string): number {
  let result = 0;
  const ranges: string[] = input.split(',');

  ranges.forEach((range: string) => {
    const [start, end] = range.split('-');
    for (let n = parseInt(start, 10); n <= parseInt(end, 10); n += 1) {
      if (idIsInvalid(n)) {
        result += n;
      }
    }
  });

  return result;
}
