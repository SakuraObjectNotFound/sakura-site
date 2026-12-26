---
title: "Finding the first divergence after a model move"
description: "Compare dependencies, native libraries, image patches, templates and numeric outputs in order."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI News", "peft", "Java", "onnxruntime", "transformers"]
draft: false
summaryZh: "沿依赖、原生库、图像切块、模板和数值输出排查迁移故障。"
---
Both environments load the model successfully. Give them the same 32 × 32 picture and ask them to “read the top left”. The answers differ. Start with what actually reached each model.

Use non-overlapping square patches 16 pixels wide. The original setup keeps 32 × 32 pixels, two patches across and two down, for a total of four. The target resizes to 48 × 48 first, giving three across and three down, or nine. That’s already a difference worth investigating. Match the resize settings, rerun the same picture and compare patch order and text token IDs.

The exercises below work independently. Start with inputs if the model loads. If the runtime fails to start, check dependency versions and native libraries for the target platform. Keep each processor configuration with its run so you can repeat the comparison.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-ai-workshop-patch-count`, run `java Demo.java` and compare the result with `expected.txt`. The archive covers the patch-count example in this article. Check Python dependencies, the ONNX Runtime native library and WebGPU behaviour separately in your target environments.

<span id="case-java-ai-workshop-patch-count"></span>

## One more pixel around a photo

A decimal point sits in the bottom right corner of a receipt resized to 225 by 225. Patches measure 16 by 16 and begin at the top left. Does the last pixel survive? Try a narrower receipt as a control.

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"16","224","384"}) {
            System.out.println((Integer.parseInt(s)/16)*(Integer.parseInt(s)/16));
        }

        for (int width : new int[]{224, 225}) {
            int height = 225;
            int crop = (width / 16) * (height / 16);
            int pad = ((width + 15) / 16) * ((height + 15) / 16);
            System.out.println(crop + " " + pad + " " + (pad - crop));
        }
    }
}
```

```text
1
196
576
196 210 14
196 225 29
```

The first three lines count square images with sides of 16, 224 and 384 pixels, all exact multiples of the patch size. The last two lines are the receipts, both 225 pixels tall. The columns give the count after cropping, the count after padding and the difference.

16 × 14 = 224, leaving a strip one pixel high at the bottom. Keeping only complete patches loses the decimal point on both receipts. At width 224, padding the strip adds 14 patches. At width 225 there’s a strip down the right as well. Count 14 along each edge and one in the corner for 29 extra patches.

Mark the four corners in distinct colors and inspect the processed image. These counts cover a grid of disjoint patches. Account separately for extra tokens and any later merging before budgeting language model input.

Complete example · `java-ai-workshop-patch-count/Demo.java`

<span id="case-release-lab-qwen-vl-config-roundtrip"></span>

## A round trip for a vision model’s configuration

Transformers 4.57.6 fixed the model type recorded when Qwen2-VL and Qwen2.5-VL configurations were saved and loaded again. A repackaged model can keep its weights intact while changing the class a loader selects. [huggingface/transformers v4.57.6 · 2026-01-16](https://github.com/huggingface/transformers/releases/tag/v4.57.6)

### Compare vision settings across a save and reload

Start with a local copy of the configuration and note its revision and top-level model_type. Read it with AutoConfig.from_pretrained, write it to an empty directory with save_pretrained, then load that directory. Record both Python class names, both model_type values and the value in the saved JSON. Keep the directories separate so that an old file cannot supply a missing setting.

<span id="case-release-lab-chat-template-control-token-fixtures"></span>

## When a user quotes a control token in a chat template

Suppose a customer quotes a special token in a chat message. Does it remain visible text or unexpectedly start a new turn? Render the same conversation with one tokenizer configuration on both sides of the Transformers 5.25.1 update. [huggingface/transformers v5.25.1 · 2026-12-02](https://github.com/huggingface/transformers/releases/tag/v5.25.1)

### A control token inside quoted text

Pin a local tokenizer revision and choose one control marker from its own configuration. Prepare a plain sentence and another that quotes the marker as text. Submit each as a single user message to the same template and inspect rendered text and token IDs. Record the expectation for the sanitization setting your application uses. A separate two-message fixture gives you a reference for a genuine message boundary.

<span id="case-release-lab-webgpu-nan-mask"></span>

## Four inputs for a WebGPU NaN mask

Version 0.6.0 of ONNX Runtime’s WebGPU plugin added kernels including IsNaN and IsInf. Both return booleans. Positive infinity and NaN should light up different positions. [microsoft/onnxruntime plugin-ep-webgpu/v0.6.0 · 2026-11-16](https://github.com/microsoft/onnxruntime/releases/tag/plugin-ep-webgpu/v0.6.0)

### Expected masks for finite values, infinities and NaN

Think of this mask as a row of checkboxes. The model has a single operation, `IsNaN`. Give it 0, NaN, positive infinity and negative infinity in that order. Only the second box should be checked, giving false, true, false, false.

Run this once with the plugin installed and once on the CPU. If both mark the second box, look up the provider assigned to `IsNaN`. A fallback to the CPU could give you two correct results while testing the same execution path twice.

<span id="case-release-lab-peft-dependency-floor"></span>

## Testing the dependency floor of a PEFT adapter project

A training machine pinned to an older Transformers release can fail before the first batch. The PEFT 0.18.1 notes explain why an earlier build insisted on version 4.52. Keep separate logs for package resolution, module imports and loading an adapter to locate the first incompatible step. [huggingface/peft v0.18.1 · 2026-01-09](https://github.com/huggingface/peft/releases/tag/v0.18.1)

### Separate dependency resolution from import

Install the oldest combination your project explicitly supports in an empty environment and keep the resolved package versions. Run the import probe below. If it succeeds, load a small archived model and its matching adapter from disk. Repeat in your usual environment. Keep the failing stage alongside the exception so that missing fixture files are distinguishable from package incompatibility.

To try just the import check, run `python -m venv .venv` in an empty folder. For the following commands use `.venv\Scripts\python.exe` on Windows or `.venv/bin/python` on macOS or Linux in place of `python`. Run `python -m pip install peft==0.18.1 transformers==4.57.6 torch==2.9.1`. Save the code as `versions.py` and run `python versions.py`. On Windows with Python 3.13 this printed `0.18.1 4.57.6`. This downloads PyTorch and checks only that the modules import together.

```python
import peft
import transformers

print(peft.__version__, transformers.__version__)
```

<span id="case-release-lab-mac-arm-java-native-smoke"></span>

## A Java smoke test for ONNX Runtime on Apple silicon

ONNX Runtime 1.24.2 includes a fix for Java support and JAR tests on macOS ARM64. The architecture of the running JVM matters as much as the model of the machine. [microsoft/onnxruntime v1.24.2 · 2026-02-19](https://github.com/microsoft/onnxruntime/releases/tag/v1.24.2)

### From native library load to first inference

Start the application’s JDK on the target Mac. Put com.microsoft.onnxruntime:onnxruntime:1.24.2 on the class path and run the probe below. Once the environment opens, create a session for a small model you already ship and record its input names. Loading native code and parsing a particular model exercise two separate boundaries.

```java
import ai.onnxruntime.OrtEnvironment;

class NativeProbe {
    public static void main(String[] args) throws Exception {
        System.out.println(System.getProperty("os.arch"));
        try (var environment = OrtEnvironment.getEnvironment()) {
            System.out.println(environment.getVersion());
        }
    }
}
```

Save as `NativeProbe.java`. On macOS, run `java -cp onnxruntime-1.24.2.jar NativeProbe.java`, using the actual path to your JAR.

The probe compiles with Java 17 and this JAR. A Windows x64 comparison run printed the architecture and stopped during native DLL initialization. The macOS ARM64 result requires a run on that architecture.

## Sources

- [Vision Transformer · Dosovitskiy et al.](https://arxiv.org/abs/2010.11929)
- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)

## Reflection

Both loaders report success. One hands me a four-piece puzzle, the other a nine-piece one. Two small previews in the report could save me a long afternoon wondering what the model saw in the top left.

## A question to consider

Both systems now produce four tiles. Mark the four corners of the original red, yellow, blue and green and keep each tile’s export index. How could the position of each mark within its tile and the order of the tiles distinguish a vertical flip of the image from a change in tile order?
