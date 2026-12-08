import argparse


def normalize_name(name: str) -> str:
    """Collapse whitespace in a workshop participant's name."""
    return " ".join(name.split())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Normalize a workshop participant's name.")
    parser.add_argument("name")
    args = parser.parse_args()
    print(normalize_name(args.name))
