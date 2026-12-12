---
title: "为脚本字符串转义字符（StringEscapeUtils.escapeEcmaScript）"
description: "用 Apache Commons Text 1.13.0 的 StringEscapeUtils.escapeEcmaScript 为脚本字符串转义字符。比较 3 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-11-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

资料归档日为 2026-11-13，本文首次发布于 2026-12-12。

先观察前两次调用。`StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` 得到 `He didn\'t say, \"stop!\"`，而 `StringEscapeUtils.escapeEcmaScript(null)` 得到 `null`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringEscapeUtils.escapeEcmaScript
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.StringEscapeUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\""));
        show(StringEscapeUtils.escapeEcmaScript(null));
        show(StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"x"));
    }
}
```

## 逐行核对返回值

```text
[He didn\'t say, \"stop!\"]
[null]
[He didn\'t say, \"stop!\"x]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` 改为 `StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"x")` 后，返回 `He didn\'t say, \"stop!\"x`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [还原 XML 字符实体（StringEscapeUtils.unescapeXml）](/zh/blog/java-api-stringescapeutils-unescapexml/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
转义取决于文本下一步要进入的格式。往返测试要用同一种格式的读写器；数据再次进入其他格式之前，还要按新边界处理。

## 思考
把 `StringEscapeUtils.escapeEcmaScript` 用在自己的数据里，哪一种输入必须与 `He didn\'t say, \"stop!\"` 对应的情况分开处理？
