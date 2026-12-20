"""Report forbidden dash characters in repository documentation."""
import sys
from pathlib import Path


def audit(root):
    failures = []
    for path in sorted(root.rglob("*")):
        if not path.is_file() or any(p in {".git", "node_modules", ".venv"} for p in path.parts):
            continue
        if path.suffix.lower() not in {".md", ".rst", ".tex", ".html", ".svg", ".txt"}:
            continue
        for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if any(chr(code) in line for code in (0x2013, 0x2014)):
                failures.append(f"{path}:{number}")
    return failures

if __name__ == "__main__":
    failures = audit(Path(sys.argv[1] if len(sys.argv)>1 else "."))
    print("\n".join(failures))
    raise SystemExit(bool(failures))
