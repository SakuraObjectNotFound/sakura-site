---
title: "读回带引号的 CSV 字段（StringEscapeUtils.unescapeCsv）"
description: "用 Apache Commons Text 1.13.0 的 StringEscapeUtils.unescapeCsv 读回带引号的 CSV 字段。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-05-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

资料归档日为 2026-05-12，本文首次发布于 2026-12-12。

先观察前两次调用。`StringEscapeUtils.unescapeCsv("foo.bar")` 得到 `foo.bar`，而 `StringEscapeUtils.unescapeCsv("\"foo,bar\"")` 得到 `foo,bar`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringEscapeUtils.unescapeCsv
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
        show(StringEscapeUtils.unescapeCsv("foo.bar"));
        show(StringEscapeUtils.unescapeCsv("\"foo,bar\""));
        show(StringEscapeUtils.unescapeCsv("\"foo\"\"bar\""));
        show(StringEscapeUtils.unescapeCsv("foo.barx"));
    }
}
```

## 逐行核对返回值

```text
[foo.bar]
[foo,bar]
[foo"bar]
[foo.barx]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringEscapeUtils.unescapeCsv("foo.bar")` 改为 `StringEscapeUtils.unescapeCsv("foo.barx")` 后，返回 `foo.barx`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [给 JSON 字符串中的控制字符转义（StringEscapeUtils.escapeJson）](/zh/blog/java-api-stringescapeutils-escapejson/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
转义取决于文本下一步要进入的格式。往返测试要用同一种格式的读写器；数据再次进入其他格式之前，还要按新边界处理。

## 思考
把 `StringEscapeUtils.unescapeCsv` 用在自己的数据里，哪一种输入必须与 `foo.bar` 对应的情况分开处理？
