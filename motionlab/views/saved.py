from .library import listing


def show():
    listing("Saved", "Patterns you bookmarked, kept in this browser", only_saved=True)
