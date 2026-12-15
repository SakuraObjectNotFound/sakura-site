---
title: "为 HTML 3 内容转义（StringEscapeUtils.escapeHtml3）"
description: "用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.escapeHtml3(\"a\") 得到 a，StringEscapeUtils.escapeHtml3(\"<b>a\") 得到 &lt;b&gt;a。给这位工具类同事做个两分钟面试。"
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`StringEscapeUtils.escapeHtml3("a")` 得到 `a`，而 `StringEscapeUtils.escapeHtml3("<b>a")` 得到 `&lt;b&gt;a`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringEscapeUtils.escapeHtml3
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
        show(StringEscapeUtils.escapeHtml3("a"));
        show(StringEscapeUtils.escapeHtml3("<b>a"));
        show(StringEscapeUtils.escapeHtml3(null));
        show(StringEscapeUtils.escapeHtml3("ax"));
    }
}
```

## 逐行核对返回值

```text
[a]
[&lt;b&gt;a]
[null]
[ax]
```

最后一行是本站追加的对照。原调用 `StringEscapeUtils.escapeHtml3("a")` 改为 `StringEscapeUtils.escapeHtml3("ax")` 后，返回 `ax`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

`StringEscapeUtils.escapeHtml3("a")` 返回 `"a"`，长度为 1。再看 `StringEscapeUtils.escapeHtml3("")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringEscapeUtils.escapeHtml3` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
