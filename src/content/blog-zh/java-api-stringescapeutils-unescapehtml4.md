---
title: "还原 HTML 4 实体（StringEscapeUtils.unescapeHtml4）"
description: "输入换了身衣服，认得出返回值吗？用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeHtml4(\"&zzzz;\") 得到 &zzzz;，StringEscapeUtils.unescapeHtml4(\"&Beta;\") 得到 Β。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`StringEscapeUtils.unescapeHtml4("&zzzz;")` 得到 `&zzzz;`，而 `StringEscapeUtils.unescapeHtml4("&Beta;")` 得到 `Β`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringEscapeUtils.unescapeHtml4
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
        show(StringEscapeUtils.unescapeHtml4("&zzzz;"));
        show(StringEscapeUtils.unescapeHtml4("&Beta;"));
        show(StringEscapeUtils.unescapeHtml4("& &amp;"));
        show(StringEscapeUtils.unescapeHtml4("&zzzz;x"));
    }
}
```

## 逐行核对返回值

```text
[&zzzz;]
[Β]
[& &]
[&zzzz;x]
```

最后一行是本站追加的对照。原调用 `StringEscapeUtils.unescapeHtml4("&zzzz;")` 改为 `StringEscapeUtils.unescapeHtml4("&zzzz;x")` 后，返回 `&zzzz;x`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [为脚本字符串转义字符（StringEscapeUtils.escapeEcmaScript）](/zh/blog/java-api-stringescapeutils-escapeecmascript/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`StringEscapeUtils.unescapeHtml4("& &amp;")` 返回 `"& &"`，长度为 3。再看 `StringEscapeUtils.unescapeHtml4(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringEscapeUtils.unescapeHtml4` 用在自己的数据里，哪一种输入必须与 `&zzzz;` 对应的情况分开处理？
