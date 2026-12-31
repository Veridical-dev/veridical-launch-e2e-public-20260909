/** How many pages `total` items need. */
function pageCount(total, perPage) {
  return Math.ceil(total / perPage);
}

/** The first and the last position of page `number`, for "Showing 21 to 40". */
function pageWindow(number, perPage = 20) {
  const start = (number - 1) * perPage;
  return { start, end: start + perPage };
}

/** The items of page `number`, counted from 1. */
function page(items, number, perPage = 20) {
  const { start, end } = pageWindow(number, perPage);
  return items.slice(start, end);
}

/** The items of the last page. */
function lastPage(items, perPage = 20) {
  return page(items, pageCount(items.length, perPage), perPage);
}

module.exports = { pageCount, page, pageWindow, lastPage };
