# Algorithm practice

[中文题库](https://objectnotfound.top/zh/ai/lab/algorithms/) · [English bank](https://objectnotfound.top/ai/lab/algorithms/)

## 维护题库

原有 16 题保留在 `src/lab/problems.ts` 和 `src/lab/solutions.ts`，题号、链接、进度与草稿键保持不变。新增题目的永久标识为函数名，综合题使用 `输入步骤名-求解函数名`。新增题目时请保留旧标识。

- `queries.py` 和 `queries.txt` 定义单项算法、题型、难度、复杂度键、题名、题面和提示。双语字段先中文后英文。
- `stages.py` 和 `stages.txt` 定义综合题的输入处理方式和搭配。每个组合在 `titles.txt` 有独立的双语题名。`inputs.txt` 和 `costs.txt` 提供输入范围及复杂度解释。
- `stage_checks.py` 和 `witness.py` 用直接枚举等方法复核输入处理和求解结果。第一组用例还会输出可核对的下标、分组或统计过程。枚举仅用于短样例。
- `emit.py` 支持这里使用的 Python 语法子集，生成可阅读的 Java、JavaScript 和 TypeScript 函数。网页按需组合参考代码，用户提交的代码只在浏览器中运行。

在仓库根目录使用 Python 3.10 以上版本运行 `python scripts/algorithms/build.py`。同时提交 `src/lab/catalog.json` 和 `src/lab/references.json`。运行 `npm run build` 检查双语题目与前端解法。安装 Playwright 后，可在运行浏览器测试时设置环境变量 `LAB_ALL=1`，逐题运行四种语言。

## Maintaining the bank

The first 16 problems live in `src/lab/problems.ts` and `src/lab/solutions.ts`. Stable function names identify the other single-skill problems. Pairs use `stage-query` IDs. Preserve these keys for links, drafts and progress.

Define each algorithm in `queries.py` with a matching row in `queries.txt`. Add input transformations and combinations in `stages.py` and `stages.txt`. Write bilingual titles in `titles.txt`. Chinese fields precede English ones. Input constraints and cost explanations live in `inputs.txt` and `costs.txt`.

From the repository root, run `python scripts/algorithms/build.py` with Python 3.10 or newer. Each problem ID seeds a reproducible set of short cases. The builder checks the intermediate sequence and final result against small independent implementations. It also saves the first worked example. The compiler in `emit.py` handles the subset of Python used here. Commit both generated files in `src/lab`, `catalog.json` and `references.json`.

Run `npm run build` for the site checks, including JS and TS solutions. With Playwright installed, set `LAB_ALL=1` when running the browser suite to exercise every reference through the UI. Normal browser tests cover the original bank and a selection of the new problems. All cases are public. Readers can use them to check their work locally.
