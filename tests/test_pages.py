from pages import page, page_count


def test_page_count():
    assert page_count(41, 20) == 3


def test_first_page():
    assert page(list(range(50)), 1) == list(range(20))


def test_page_zero_is_refused():
    try:
        page([1, 2, 3], 0)
    except ValueError:
        return
    raise AssertionError("page 0 was accepted")
