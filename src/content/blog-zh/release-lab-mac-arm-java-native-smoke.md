---
title: "在 Apple 芯片上检查 ONNX Runtime 的 Java 原生库"
description: "ONNX Runtime 1.24.2 的修复清单里有一项专门针对 macOS ARM64 上的 Java 支持。验证发布包时，进程实际运行的架构和机器型号都要记。"
pubDate: 2026-02-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "onnxruntime"]
featured: false
draft: false
---

资料归档于 2026-02-20，本站首次发布于 2026-12-12。

ONNX Runtime 1.24.2 的修复清单里有一项专门针对 macOS ARM64 上的 Java 支持。验证发布包时，进程实际运行的架构和机器型号都要记。 [microsoft/onnxruntime v1.24.2 · 2026-02-19](https://github.com/microsoft/onnxruntime/releases/tag/v1.24.2)

## 在项目里验证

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

## 读后有感

将探针日志连同 JDK 架构、依赖坐标附在打包记录里。若第二步失败，第一步留下来的信息仍有定位价值。

## 思考

你的持续集成里，哪台实际运行 Java 的机器和交付环境最接近？
