"""Read Python method arguments or package metadata directly from a wheel."""

import argparse
import ast
from email.parser import BytesParser
from pathlib import Path
from zipfile import ZipFile


def inspect_wheel(path: Path, symbol: str | None) -> None:
    with ZipFile(path) as wheel:
        if not symbol:
            metadata_path = next(p for p in wheel.namelist() if p.endswith(".dist-info/METADATA"))
            metadata = BytesParser().parsebytes(wheel.read(metadata_path))
            print("Requires-Python", metadata.get("Requires-Python"))
            for dependency in metadata.get_all("Requires-Dist", []):
                print("Requires-Dist", dependency)
            return

        # A wheel may put importable modules in its installation scheme
        # directories. The distribution and version are not part of the import.
        names = set(wheel.namelist())
        roots = [""] + sorted({
            "/".join(parts[:2]) + "/"
            for entry in names
            if len(parts := entry.split("/")) > 2 and parts[0].endswith(".data")
            and parts[1] in {"purelib", "platlib"}
        })
        parts = symbol.split(".")
        for depth in range(len(parts) - 1, 0, -1):
            module = "/".join(parts[:depth])
            paths = (module + ".py", module + "/__init__.py")
            for filename in (root + path for root in roots for path in paths):
                if filename not in names:
                    continue
                node = ast.parse(wheel.read(filename))
                for name in parts[depth:]:
                    matches = [child for child in getattr(node, "body", [])
                               if getattr(child, "name", None) == name]
                    node = next((child for child in reversed(matches)
                                 if not any(isinstance(d, ast.Name) and d.id in {"overload", "property"}
                                            for d in getattr(child, "decorator_list", []))), None)
                if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                    print(filename, symbol, ast.unparse(node.args), sep="\n")
                    return
        print("No matching function definition in this wheel:", symbol)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("wheel", type=Path)
    parser.add_argument("symbol", nargs="?")
    args = parser.parse_args()
    inspect_wheel(args.wheel, args.symbol)
