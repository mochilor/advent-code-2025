import puzzle1 from '../src/04/puzzle1';
import puzzle2 from '../src/04/puzzle2';

test('Example input', () => {
  const input = `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`;

  expect(puzzle1(input)).toBe(13);
  expect(puzzle2(input)).toBe(43);
});
