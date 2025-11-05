const solution = require('./solution');

test('Example 1: Full week present', () => {
  const input = {
    '2020-01-01': 4,
    '2020-01-02': 4,
    '2020-01-03': 6,
    '2020-01-04': 8,
    '2020-01-05': 2,
    '2020-01-06': -6,
    '2020-01-07': 2,
    '2020-01-08': -2
  };
  const output = solution(input);
  expect(output).toEqual({ Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2 });
});

test('Example 2: Missing Thu & Fri', () => {
  const input = {
    '2020-01-01': 6,
    '2020-01-04': 12,
    '2020-01-05': 14,
    '2020-01-06': 2,
    '2020-01-07': 4
  };
  const output = solution(input);
  expect(output).toEqual({ Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14 });
});

test('Handles partial missing days', () => {
  const input = {
    '2021-06-07': 10, // Mon
    '2021-06-09': 20, // Wed
    '2021-06-13': 30  // Sun
  };
  const output = solution(input);
  expect(output.Mon).toBe(10);
  expect(output.Wed).toBe(20);
  expect(output.Sun).toBe(30);
});

test('Handles multiple same-day entries', () => {
  const input = {
    '2020-01-01': 4,  // Wed
    '2020-01-08': 6,  // Wed again
    '2020-01-02': 5,  // Thu
    '2020-01-03': 1   // Fri
  };
  const output = solution(input);
  expect(output.Wed).toBe(10); // 4 + 6
  expect(output.Thu).toBe(5);
  expect(output.Fri).toBe(1);
});
