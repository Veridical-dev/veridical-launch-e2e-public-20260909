from pages import page, page_count


def test_page_count():
    assert page_count(41, 20) == 3


def test_first_page():
    assert page(list(range(50)), 1) == list(range(20))
