const { pageCount, page, pageWindow, lastPage } = require('../src/pages');

test('counts a page that is not full', () => {
  expect(pageCount(41, 20)).toBe(3);
});

test('gives the first page', () => {
  expect(page([1, 2, 3], 1, 2)).toEqual([1, 2]);
});

test('computes the window for a 1-based page number', () => {
  expect(pageWindow(1, 2)).toEqual({ start: 0, end: 2 });
  expect(pageWindow(2, 20)).toEqual({ start: 20, end: 40 });
});

test('gives the last page', () => {
  expect(lastPage([1, 2, 3], 2)).toEqual([3]);
});
