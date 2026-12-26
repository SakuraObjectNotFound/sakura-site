---
title: "Three inputs that distinguish four ThresholdedRelu behaviours"
description: "Test equality, missing attributes and output magnitude, then probe the adjacent float32 values at the threshold."
pubDate: 2026-08-01
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "分别检查等号、默认阈值与输出幅度，用相邻的 float32 数定位误差。"
---

ThresholdedRelu checks each number against a threshold called `alpha`. Set it to 2. Values strictly above 2 pass through unchanged. Everything else becomes zero.

Try three inputs, 1.5, 2 and 2.5. The first row gives the expected result. The other three show possible mistakes. A test that counts only nonzero values would let the last row pass.

| Implementation | 1.5 | 2 | 2.5 |
|---|---|---|---|
| Pass x through when x > 2 | 0 | 0 | 2.5 |
| Omit the attribute, default to 1 | 1.5 | 2 | 2.5 |
| Allow equality | 0 | 2 | 2.5 |
| Subtract 2 before ReLU | 0 | 0 | 0.5 |

Read across. A 1.5 in the first column suggests checking the exported attributes. If the first column is zero and the middle value is 2, check the comparison operator. A final value of 0.5 calls for a look at the arithmetic.

## Running the tests

Save [onnx_lab.py](/labs/onnx_lab.py) in a fresh directory and open a terminal there. Use Python 3.13 for the installation command below. Choose one section, save its Python blocks in order in `check.py` alongside the helper and run `python check.py`. If you run only the second block, add `from onnx_lab import probe` at the top.

There are two ways to read a zero here. With `changed = 0`, adding one to a single input changed no output positions. The array may still contain nonzero values. A `first` line appears only when something changed. It gives the first affected position and its old and new values.

```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

<a id="case-ai-onnx-thresholdedrelu"></a>

## Test ONNX ThresholdedRelu at the exact float32 boundary

At a threshold of 2, an input of exactly 2 must yield zero. Testing 1.9 and 2.1 alone lets an implementation using `>=` pass. The missing counterexample sits between them.

The first probe moves from 0.1549474 to 1.154947, both below the threshold. The second goes from 1.764052 to 2.764052 and passes the entire new value. Neither probes equality.

| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This time the node explicitly sets `{"alpha": 2.0}`. Read the new value after `first [2]`. The entire 2.2 survives.

```python
from onnx_lab import probe

probe("test_thresholdedrelu", 30)
```

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

```python
probe("test_thresholdedrelu", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0 -> 2.764052
```

### Test adjacent representable values

`nextafter` gives the next representable value in a chosen direction. Logs rounded to two decimals show 2.00 for every input, yet only the right neighbour survives. Keep the original precision and check the output array directly.

```python
import numpy as np
from onnx import helper
from onnx.reference import ReferenceEvaluator

t = np.float32(2)
lo = np.nextafter(t, np.float32(0))
hi = np.nextafter(t, np.float32(3))
x = np.array([lo, t, hi], dtype=np.float32)
node = helper.make_node("ThresholdedRelu", ["x"], ["y"], alpha=2.0)
y = ReferenceEvaluator(node).run(None, {"x": x})[0]
np.testing.assert_array_equal(y, np.array([0, 0, hi], dtype=x.dtype))
```

<a id="case-ai-onnx-thresholdedrelu-default"></a>

## Detect an omitted alpha in an ONNX ThresholdedRelu export

An exported model keeps more positive values than the one trained with `alpha=2`. Feed the isolated node 0.5, 1.5 and 2.5. If export dropped the attribute, the default of one lets the middle value through.

Return to the `[3, 4, 5]` input above. Increase the value at offset 30 from about 0.155 to 1.155 again. The previous run had no `first` line. This time we get `first [1, 2, 0]`. The same number falls below 2 and above 1.

Inspect the node and input order in the model file for `test_thresholdedrelu_default` linked below. This node omits `alpha`. In the comparison that follows, which two settings of `run` produce identical outputs?

```python
from onnx_lab import probe

probe("test_thresholdedrelu_default", 30)
```

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0 -> 1.154947
```

```python
probe("test_thresholdedrelu_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

### Use the outer values as controls

All three nodes zero out 0.5 and retain 2.5. If either control fails, check preprocessing and node selection. The middle value distinguishes these two candidate thresholds. Inspect the attribute list to establish whether export actually omitted one.

```python
import numpy as np
from onnx import helper
from onnx.reference import ReferenceEvaluator

def run(**attrs):
    node = helper.make_node("ThresholdedRelu", ["v"], ["out"], **attrs)
    values = np.array([0.5, 1.5, 2.5], dtype=np.float32)
    return ReferenceEvaluator(node).run(None, {"v": values})[0]

np.testing.assert_array_equal(run(), run(alpha=1.0))
assert run().tolist() == [0.0, 1.5, 2.5]
assert run(alpha=2.0).tolist() == [0.0, 0.0, 2.5]
```

<a id="case-ai-onnx-thresholdedrelu-example"></a>

## Why subtracting the threshold changes a ReLU output

A rewrite from `ThresholdedRelu(x, alpha=2)` to `Relu(x - 2)` can slip through a test that only counts nonzero values.

Increase the fixture’s 1.2 by one. ONNX keeps 2.2 while the subtraction leaves about 0.2. A downstream sum accumulates a separate error for each value that passes the threshold.

| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[5]` | `-1.5, 0, 1.2, 2` |

Explicit node attributes are `{"alpha": 2.0}`.

```python
from onnx_lab import probe

probe("test_thresholdedrelu_example", 2)
```

```text
x[flat 2]: 1.2 -> 2.2
y: [5] -> [5]
changed = 1
first [2]: 0 -> 2.2
```

```python
probe("test_thresholdedrelu_example", 0)
```

```text
x[flat 0]: -1.5 -> -0.5
y: [5] -> [5]
changed = 0
```

### The same mask, two different sums

Try six numbers chosen by hand. The two that pass are 2.2 and 4. Both formulas mark the same positions as nonzero, giving identical masks. Now add the values. One sum is `2.2 + 4 = 6.2`. The other is `0.2 + 2 = 2.2`. Each position loses 2, for a total difference of 4. This NumPy example compares just the formulas. The five-element fixture above runs the ONNX node.

```python
import numpy as np

x = np.array([-1.5, 0, 1.2, 2, 2.2, 4], dtype=np.float32)
keep = np.where(x > 2, x, 0)
shift = np.maximum(x - 2, 0)
np.testing.assert_array_equal(keep != 0, shift != 0)
np.testing.assert_allclose(keep - shift, [0, 0, 0, 0, 2, 2])
assert np.isclose(keep.sum() - shift.sum(), 4)
```

## Fixtures and operator specifications

- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_default)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_example)

## Reflections

The sign at the door says two dollars. I’ve got two fifty, so in I go. I check my pocket on the other side. Fifty cents. Somehow I’ve installed a ticket booth.

## A question to consider

Keep the threshold at 2. Another implementation writes 1 for every passing value and still gets the nonzero count right. You get a single test. Which input and expected output would catch it?
