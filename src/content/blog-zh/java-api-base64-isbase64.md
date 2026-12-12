---
title: "检查 Base64 字符表（Base64.isBase64）"
description: "用 Apache Commons Codec 1.17.1 的 Base64.isBase64 检查 Base64 字符表。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-02-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
---

资料归档日为 2026-02-12，本文首次发布于 2026-12-12。

先观察前两次调用。`Base64.isBase64(new byte[] { 0 })` 得到 `false`，而 `Base64.isBase64(new byte[] { 'A' })` 得到 `true`。这对输入可以作为升级库时最小的一组检查。

## 运行 Base64.isBase64
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.Base64;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Base64.isBase64(new byte[] { 0 }));
        show(Base64.isBase64(new byte[] { 'A' }));
        show(Base64.isBase64(new byte[] { 'A', 'Z', 'a' }));
        show(Base64.isBase64(new byte[] { 'X' }));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[true]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `Base64.isBase64(new byte[] { 'A' })` 改为 `Base64.isBase64(new byte[] { 'X' })` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
将这些调用放到真正读写该值的边界，连同预期返回值一起保留。升级依赖时用相同输入再跑一次，就能定位是哪一步改变了行为。

## 思考
把 `Base64.isBase64` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
