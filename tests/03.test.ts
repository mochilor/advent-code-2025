import puzzle1 from '../src/03/puzzle1';
// import puzzle2 from '../src/03/puzzle2';

test('Example input', () => {
  const input = `987654321111111
811111111111119
234234234234278
818181911112111`;

  expect(puzzle1(input)).toBe(357);
  // expect(puzzle2(input)).toBe(4174379265);
});
