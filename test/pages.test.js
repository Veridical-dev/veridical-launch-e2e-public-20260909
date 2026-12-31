const { pageCount, page } = require('../src/pages');

test('counts a page that is not full', () => {
  expect(pageCount(41, 20)).toBe(3);
});

test('gives the first page', () => {
  expect(page([1, 2, 3], 1, 2)).toEqual([1, 2]);
});

test('refuses page zero', () => {
  expect(() => page([1, 2, 3], 0, 2)).toThrow(RangeError);
});
