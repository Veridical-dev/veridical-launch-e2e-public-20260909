/** How many pages `total` items need. */
function pageCount(total, perPage) {
  return Math.ceil(total / perPage);
}

/** The items of page `number`, counted from 1. Throws a RangeError for a page that does not exist. */
function page(items, number, perPage = 20) {
  if (number < 1 || number >= pageCount(items.length, perPage)) {
    throw new RangeError(`there is no page ${number}`);
  }
  const start = (number - 1) * perPage;
  return items.slice(start, start + perPage);
}

/** The items of the last page. */
function lastPage(items, perPage = 20) {
  return page(items, pageCount(items.length, perPage), perPage);
}

module.exports = { pageCount, page, lastPage };
