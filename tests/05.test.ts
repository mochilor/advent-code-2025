import puzzle1 from '../src/05/puzzle1';
import puzzle2 from '../src/05/puzzle2';

test('Example input', () => {
  const input = `3-5
10-14
16-20
12-18

1
5
8
11
17
32`;

  expect(puzzle1(input)).toBe(3);
  expect(puzzle2(input)).toBe(14);
});
