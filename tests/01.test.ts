import puzzle1 from '../src/01/puzzle1';
import puzzle2 from '../src/01/puzzle2';

test('Example input', () => {
  const input = `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`;
  expect(puzzle1(input)).toBe(3);
  expect(puzzle2(input)).toBe(6);
});
