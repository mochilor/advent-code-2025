import puzzle1 from '../src/02/puzzle1';
import puzzle2 from '../src/02/puzzle2';

test('Example input', () => {
  const input = '11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124';

  expect(puzzle1(input)).toBe(1227775554);
  expect(puzzle2(input)).toBe(4174379265);
});
