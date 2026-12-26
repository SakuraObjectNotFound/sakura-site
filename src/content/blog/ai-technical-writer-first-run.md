---
title: "What did “run the example” leave out? A writer tests a quickstart"
description: "Start in an empty folder, total a shopping list and deliberately break a header. Build a writing sample with a verifiable first run."
pubDate: "2026-12-27"
ai: {"kind": "roles"}
tags: ["AI", "Documentation", "Python"]
featured: false
draft: false
summaryZh: "从空目录做一张购物清单，跑出 5，再让它变成 6。把文件名、输入、预期和一次受控失败写进作品。"
---

“Place the data file in the project directory and run the example.”

Add a terminal screenshot showing a five and the page looks almost complete. Now hand the computer to a first-time reader. They have two downloaded files and three folders called “Project” sitting in their inbox.

For a technical writing portfolio, keep that opening line as your first draft. Create an empty folder called `quickstart`. Give the reader a small goal, counting the individual items on a shopping list. By the end of this short guide they'll be able to change the result themselves.

## A page you can hand to a reader

Start with a terminal where `python --version` reports Python 3.13 and an editor that can save plain text. The example uses only modules included with Python. If the terminal can't find `python` yet, resolve the interpreter installation or startup command first. There's no need to troubleshoot the shopping list format at this point.

Create `cart.csv` inside `quickstart` and save these three lines as UTF-8. The first line names the columns. Keep both quotation marks and the comma between them on the second line.

```csv
item,qty
"paper, blue",2
pencil,3
```

In the same folder create `count_items.py` and paste the following code. Show the complete filenames in your editor and check that neither has an extra `.txt` at the end.

```python
import csv
from pathlib import Path

path = Path(__file__).with_name("cart.csv")
with path.open(encoding="utf-8-sig", newline="") as f:
    rows = csv.DictReader(f)
    print(sum(int(row["qty"]) for row in rows))
```

Open a terminal in `quickstart`. Type `python count_items.py` and press Enter. You should see a single line containing `5`. Two sheets of blue paper and three pencils. Now change the last line of the shopping list to `pencil,4`, save it and repeat the command. You should see `6`. You changed the data file. The program can stay just as it is.

## What did “works here” mean?

The reader's page can end at six. The portfolio also needs a test sheet for the reviewer. Record the operating system, interpreter version, starting directory, exact contents of both files, command, expected result and observed result. A local run on Windows with Python 3.13.15 printed five at first and six after the pencil edit. With the quantity restored to three, running `python quickstart/count_items.py` from the parent folder printed five again.

Make two images for the test sheet. Crop the first to the command and output so the reader sees the number at once. Include the current directory in the second and put the file list beside it. Mask personal folder names before sharing, keeping enough of the path to distinguish the parent directory from the exercise folder.

Why go up one level? The script uses its own path to locate the shopping list beside it. If it simply opened `cart.csv` by name, the relative path would start from the current working directory. An author running from inside the project and a reader launching it from outside could get different results with the same files. The line on the test sheet about where the terminal opened helps distinguish the two implementations.

Take another look at the blue paper. The comma in the product name is deliberate. Split the line at every comma and the second line falls into three pieces. Here `csv.DictReader` uses the header to identify columns. The quoted product name stays in one field. The quantity comes back as the text “2,” which `int` converts to an integer. A first-time reader can get through the exercise without a lesson on file formats. The writer should know what those quotation marks are protecting.

## Give it a chance to fail

Restore the original shopping list and replace only the header `qty` with `count`. Leave the two data rows alone. In the local test the last line of the error was `KeyError: 'qty'`. The program still asks for the old column name and fails on the first data row. Restore the three lowercase letters, save the file and check for five again. Put that short message in the troubleshooting note and the reader can skip sending a full screen of errors to the author.

If you have an AI assistant shorten the page, give the revision a test. Start in a fresh folder and give a reader that one page alone. Record the first words you have to add aloud. Listen for “put it beside the other one” or “yes, that comma too.” Those words usually belong back in the original step, ahead of another half page of frequently asked questions. If no one has tried the page independently, label the record as an author test and leave the reader test open.

You could limit this version to positive whole quantities. A header alone would yield zero. Entering “half a pack” would lead to another kind of problem. Document the input you verified and leave fractional packs for a later version.

## Sources

- [Diátaxis on reliable tutorial experiences](https://diataxis.fr/tutorials/)
- [Python 3.13 on CSV headers, newlines and quoting](https://docs.python.org/3.13/library/csv.html)

## Reflections

I prefer the second screenshot, the one with the six. The five was in the manuscript all along. Anyone could read it aloud. The extra pencil belongs to the reader.

## A question to consider

A reader drags the shopping list to the desktop, leaving an old copy in the folder. They change three to four in the desktop file and the terminal still prints five. Where would you add a check that lets them discover which file the program actually read?
