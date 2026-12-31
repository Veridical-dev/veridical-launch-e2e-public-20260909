"""Split a list into pages."""


def page_count(total, per_page):
    """How many pages `total` items need."""
    return (total + per_page - 1) // per_page


def page(items, number, per_page=20):
    """The items of page `number`, counted from 1. Raises ValueError for a page that does not exist."""
    if number < 1 or number >= page_count(len(items), per_page):
        raise ValueError(f"there is no page {number}")
    start = (number - 1) * per_page
    return items[start:start + per_page]


def last_page(items, per_page=20):
    """The items of the last page."""
    return page(items, page_count(len(items), per_page), per_page)
