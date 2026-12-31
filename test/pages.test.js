const { pageCount, page, lastPage } = require('../src/pages');

test('counts a page that is not full', () => {
  expect(pageCount(41, 20)).toBe(3);
});

test('gives the first page', () => {
  expect(page([1, 2, 3], 1, 2)).toEqual([1, 2]);
});

test('refuses page zero', () => {
  expect(() => page([1, 2, 3], 0, 2)).toThrow(RangeError);
});

test('gives the last page', () => {
  expect(page([1, 2, 3], 2, 2)).toEqual([3]);
});

test('gives the only page of a single-page list', () => {
  expect(page([1, 2, 3], 1)).toEqual([1, 2, 3]);
});

test('refuses a page past the end', () => {
  expect(() => page([1, 2, 3], 3, 2)).toThrow(RangeError);
});

test('lastPage returns the last page', () => {
  expect(lastPage([1, 2, 3], 2)).toEqual([3]);
});
