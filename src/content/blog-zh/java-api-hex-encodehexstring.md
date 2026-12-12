---
title: "将字节显示为十六进制（Hex.encodeHexString）"
description: "用 Apache Commons Codec 1.17.1 的 Hex.encodeHexString 将字节显示为十六进制。比较 2 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-04-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
---

资料归档日为 2026-04-05，本文首次发布于 2026-12-12。

先观察前两次调用。`Hex.encodeHexString(new byte[] { 10 }, true)` 得到 `0a`，而 `Hex.encodeHexString(new byte[] { 10 }, false)` 得到 `0A`。这对输入可以作为升级库时最小的一组检查。

## 运行 Hex.encodeHexString
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.Hex;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Hex.encodeHexString(new byte[] { 10 }, true));
        show(Hex.encodeHexString(new byte[] { 10 }, false));
    }
}
```

## 逐行核对返回值

```text
[0a]
[0A]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

## 资料与延伸阅读
- [2024 · Apache Commons Codec · HexTest.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/HexTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
将这些调用放到真正读写该值的边界，连同预期返回值一起保留。升级依赖时用相同输入再跑一次，就能定位是哪一步改变了行为。

## 思考
把 `Hex.encodeHexString` 用在自己的数据里，哪一种输入必须与 `0a` 对应的情况分开处理？
