---
title: "同一份模型换环境，第一处分歧在哪里"
description: "沿依赖、原生库、图像切块、模板和数值输出排查迁移故障。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI News", "peft", "Java", "onnxruntime", "transformers"]
draft: false
---

固定一张 32 × 32 的图，配一句“读出左上角”。先让原环境导出依赖版本、处理器配置、切块数和词元序列，再在目标环境逐项对照。若按边长 16 且无重叠切出四块，而另一边先缩放到了 48 × 48，就该从预处理开始排查。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-ai-workshop-patch-count`，运行 `java Demo.java`，把结果和 `expected.txt` 比对。本文在包里用到的是图像分块示例。Python 依赖、ONNX Runtime 原生库和 WebGPU 行为要在目标环境中分别验证。

<span id="case-release-lab-peft-dependency-floor"></span>

## 训练脚本还没开始跑，先验证适配器依赖的最低版本

给一台保留旧版 Transformers 的训练机装 PEFT，可能在任何训练代码运行之前就失败。0.18.1 的发行记录提到了意外引入的 4.52 版本门槛。把安装、模块导入和装载适配器各留一份日志，就能分清是哪一步拦住了旧环境。 [huggingface/peft v0.18.1 · 2026-01-09](https://github.com/huggingface/peft/releases/tag/v0.18.1)

### 记录依赖解析和导入各自的结果

选用项目自己声明支持的一组最低版本，在空环境中安装，并把求解得到的实际版本写到日志。随后执行下方导入探针。若导入成功，再从本地已归档的小模型及适配器完成一次装载。以项目日常使用的版本重跑同一流程。记录失败发生在哪个步骤，避免把缺失的本地权重误判为版本不兼容。

```python
import peft
import transformers

print(peft.__version__, transformers.__version__)
```

<span id="case-release-lab-mac-arm-java-native-smoke"></span>

## 在 Apple 芯片上检查 ONNX Runtime 的 Java 原生库

ONNX Runtime 1.24.2 的修复清单里有一项专门针对 macOS ARM64 上的 Java 支持。验证发布包时，进程实际运行的架构和机器型号都要记。 [microsoft/onnxruntime v1.24.2 · 2026-02-19](https://github.com/microsoft/onnxruntime/releases/tag/v1.24.2)

### 从加载原生库到第一次推理

在准备部署的 Mac 上启动与应用相同的 JDK，输出 os.arch，再把 com.microsoft.onnxruntime:onnxruntime:1.24.2 放入应用类路径。单独运行下方探针。拿到环境后，再用项目已保存的小型模型创建会话，记录模型输入名。第一步查原生库能否加载，第二步把模型解析也纳入检查。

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

保存为 `NativeProbe.java`。在 macOS 上运行 `java -cp onnxruntime-1.24.2.jar NativeProbe.java`，并把 JAR 路径替换为项目的实际位置。

此探针已用 Java 17 和上述 JAR 编译。这里的 Windows x64 对照运行打印了架构，在初始化原生 DLL 时停止；macOS ARM64 的加载结果需在该架构上测量。

<span id="case-release-lab-qwen-vl-config-roundtrip"></span>

## 给视觉模型的配置做一次往返检查

Transformers 4.57.6 修正了 Qwen2-VL 与 Qwen2.5-VL 配置保存后再读取时的模型类型。准备离线模型包时，权重没动，装载入口也可能已经变了。 [huggingface/transformers v4.57.6 · 2026-01-16](https://github.com/huggingface/transformers/releases/tag/v4.57.6)

### 比较保存前后的视觉配置

选一份本地已有的配置，记下来源版本和顶层 model_type。用 AutoConfig.from_pretrained 读取本地目录，调用 save_pretrained 写到一个新的空目录，再从新目录读取一次。分别记下两次配置对象的类名、model_type 和保存文件里的对应字段。第二个目录要独立存在，否则旧文件可能替你补全缺项。

<span id="case-java-ai-workshop-patch-count"></span>

## 给相片边缘多留一个像素

票据右下角有个小数点。预处理把图像缩到 225 × 225，接下来按 16 × 16 分块。若以左上角为原点，右下角最后一个像素能进入模型吗？再拿一张窄一点的票据对照。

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

宽 224 时只需在底部补出一行，共多 14 块。宽 225 时还要补一列，最右下的一格属于两条边，只算一次，差值是 14 加 14 再加 1。向下取整会把两张票据末行的小数点都裁掉。

调试时在四角画四色标记，直接查看预处理后的图像。这里数的是无重叠的网格，核算送进语言模型的长度还要单列额外标记和后续合并步骤。

完整示例 · `java-ai-workshop-patch-count/Demo.java`

<span id="case-release-lab-chat-template-control-token-fixtures"></span>

## 把控制标记当作普通引文时，聊天模板如何分词

用户在聊天框里引用一个特殊标记，究竟会在消息中留下几个字，还是会让模板提前换角色？用同一份分词器配置保存升级前后的渲染结果，检查 Transformers 5.25.1 涉及的清理逻辑。 [huggingface/transformers v5.25.1 · 2026-12-02](https://github.com/huggingface/transformers/releases/tag/v5.25.1)

### 正文里出现控制标记

固定本地分词器修订版，从它自己的设置中选一个控制标记，再准备一条普通文本和一条在句中引用该标记的文本。把两条都作为单一用户消息交给同一模板，只观察模板输出和 token ID。为应用选用的清理设置保留一份预期结果；真实的消息边界可用另一条包含两个独立消息的样本作对照。

<span id="case-release-lab-webgpu-nan-mask"></span>

## 用四个输入检查 WebGPU 的 NaN 掩码

ONNX Runtime 的 WebGPU 插件 0.6.0 增加了 IsNaN 和 IsInf 等内核。两者都返回布尔值，但正无穷和 NaN 应落在不同的位置。 [microsoft/onnxruntime plugin-ep-webgpu/v0.6.0 · 2026-11-16](https://github.com/microsoft/onnxruntime/releases/tag/plugin-ep-webgpu/v0.6.0)

### 有限值、无穷和 NaN 的预期掩码

在已安装该插件的运行环境中，给只含 IsNaN 的小图输入一行浮点数：0、NaN、正无穷、负无穷。预期掩码按顺序为假、真、假、假。用同一份输入对照 CPU 的结果；再查运行配置或算子分配记录，确认该算子落在哪个执行提供程序上。只比输出，无法识别回退到 CPU 的情况。

## 参考资料

- [Vision Transformer · Dosovitskiy et al.](https://arxiv.org/abs/2010.11929)
- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)

## 读后有感

同一张小图，一边切出四块，另一边先放大到 48 × 48。两边都说模型加载成功，倒也都没说谎。我会把缩放后的尺寸、切块数和词元序列留到验收结束，哪一项最先分家就从哪儿查。

## 思考

同一张图，只有浏览器算出了 `NaN`。你想先拿到原图，还是送进模型前的那组数？和原环境比时，先看哪一项？
