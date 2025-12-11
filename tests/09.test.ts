import puzzle1 from '../src/09/puzzle1';
import puzzle2 from '../src/09/puzzle2';

test('Example input', () => {
  const input = `7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3`;
  expect(puzzle1(input)).toBe(50);
  expect(puzzle2(input)).toBe(24);
});
