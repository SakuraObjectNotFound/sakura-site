---
title: "读回带引号的 CSV 字段（StringEscapeUtils.unescapeCsv）"
description: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeCsv(\"foo.bar\") 得到 foo.bar，StringEscapeUtils.unescapeCsv(\"\\\"foo,bar\\\"\") 得到 foo,bar。"
pubDate: 2026-05-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`StringEscapeUtils.unescapeCsv("foo.bar")` 得到 `foo.bar`，而 `StringEscapeUtils.unescapeCsv("\"foo,bar\"")` 得到 `foo,bar`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringEscapeUtils.unescapeCsv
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

最后一行是本站追加的对照。原调用 `StringEscapeUtils.unescapeCsv("foo.bar")` 改为 `StringEscapeUtils.unescapeCsv("foo.barx")` 后，返回 `foo.barx`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [给 JSON 字符串中的控制字符转义（StringEscapeUtils.escapeJson）](/zh/blog/java-api-stringescapeutils-escapejson/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

`StringEscapeUtils.unescapeCsv("foo.bar")` 返回 `"foo.bar"`，长度为 7。再看 `StringEscapeUtils.unescapeCsv("")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringEscapeUtils.unescapeCsv` 用在自己的数据里，哪一种输入必须与 `foo.bar` 对应的情况分开处理？
