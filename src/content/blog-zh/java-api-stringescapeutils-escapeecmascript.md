---
title: "为脚本字符串转义字符（StringEscapeUtils.escapeEcmaScript）"
description: "看到 null 就绕道？工具类倒可以先试两次。用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.escapeEcmaScript(\"He didn't say, \\\"stop!\\\"\") 得到 He didn\\'t say, \\\"stop!\\\"，StringEscapeUtils.escapeEcmaScript(null) 得到 null。"
pubDate: 2026-11-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` 得到 `He didn\'t say, \"stop!\"`，而 `StringEscapeUtils.escapeEcmaScript(null)` 得到 `null`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringEscapeUtils.escapeEcmaScript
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

最后一行是本站追加的对照。原调用 `StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` 改为 `StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"x")` 后，返回 `He didn\'t say, \"stop!\"x`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [还原 XML 字符实体（StringEscapeUtils.unescapeXml）](/zh/blog/java-api-stringescapeutils-unescapexml/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` 返回 `"He didn\\'t say, \\\"stop!\\\""`，长度为 25。再看 `StringEscapeUtils.escapeEcmaScript(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringEscapeUtils.escapeEcmaScript` 用在自己的数据里，哪一种输入必须与 `He didn\'t say, \"stop!\"` 对应的情况分开处理？
