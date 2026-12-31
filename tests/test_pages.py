from pages import page, page_count, page_numbers


def test_page_count():
    assert page_count(41, 20) == 3


def test_first_page():
    assert page(list(range(50)), 1) == list(range(20))


def test_page_numbers():
    assert page_numbers(41) == [1, 2, 3]
    assert page_numbers(0) == []
