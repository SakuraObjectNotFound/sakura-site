"""Run a single-input perturbation against the ONNX 1.18.0 reference fixtures."""
from pathlib import Path

import numpy as np
import onnx
from onnx import numpy_helper
from onnx.reference import ReferenceEvaluator


def read_tensor(path):
    tensor = onnx.TensorProto()
    tensor.ParseFromString(path.read_bytes())
    return numpy_helper.to_array(tensor)


def same_values(left, right):
    if left.dtype.kind in "fc":
        return np.isclose(left, right, rtol=1e-5, atol=1e-6, equal_nan=True)
    return np.equal(left, right)


def display(value):
    value = value.item() if isinstance(value, np.generic) else value
    return format(value, ".7g") if isinstance(value, float) else str(value)


def probe(case, index):
    """Check the supplied reference outputs, change one element, and print its effects."""
    if not case.startswith("test_") or not case.replace("_", "").isalnum():
        raise ValueError("Expected an ONNX node fixture name")
    root = Path(onnx.__file__).parent / "backend/test/data/node" / case
    model = onnx.load(root / "model.onnx")
    fixture = root / "test_data_set_0"
    feeds = {entry.name: read_tensor(fixture / f"input_{i}.pb")
             for i, entry in enumerate(model.graph.input)}
    runtime = ReferenceEvaluator(model)
    baseline = runtime.run(None, feeds)
    for i, actual in enumerate(baseline):
        expected = read_tensor(fixture / f"output_{i}.pb")
        if (actual.dtype != expected.dtype or actual.shape != expected.shape
                or not np.all(same_values(actual, expected))):
            raise AssertionError(f"Reference mismatch at output {i}")
    name = model.graph.input[0].name
    changed = feeds[name].copy()
    before = changed.flat[index]
    if changed.dtype.kind == "b":
        value = not before
    elif changed.dtype.kind in "iu":
        value = int(before) + (-1 if int(before) == np.iinfo(changed.dtype).max else 1)
    else:
        value = float(before) + 1
    changed.flat[index] = value
    print(f"{name}[flat {index}]: {display(before)} -> {display(changed.flat[index])}")
    for out, left, right in zip(model.graph.output, baseline, runtime.run(None, {**feeds, name: changed})):
        print(f"{out.name}: {list(left.shape)} -> {list(right.shape)}")
        if left.shape == right.shape:
            positions = np.flatnonzero(~same_values(left, right))
            print(f"changed = {len(positions)}")
            if len(positions):
                i = int(positions[0])
                coord = list(map(int, np.unravel_index(i, left.shape)))
                print(f"first {coord}: {display(left.flat[i])} -> {display(right.flat[i])}")
