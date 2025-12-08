import puzzle1 from '../src/06/puzzle1';
import puzzle2 from '../src/06/puzzle2';

test('Example input', () => {
  const input = `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `;

  expect(puzzle1(input)).toBe(4277556);
  expect(puzzle2(input)).toBe(3263827);
});
