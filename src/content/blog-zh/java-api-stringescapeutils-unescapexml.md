---
title: "还原 XML 字符实体（StringEscapeUtils.unescapeXml）"
description: "给这位工具类同事做个两分钟面试。用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeXml(\"&#144308;\") 得到 𣎴，StringEscapeUtils.unescapeXml(\"a b c &#144308;\") 得到 a b c 𣎴。"
pubDate: 2026-10-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`StringEscapeUtils.unescapeXml("&#144308;")` 得到 `𣎴`，而 `StringEscapeUtils.unescapeXml("a b c &#144308;")` 得到 `a b c 𣎴`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringEscapeUtils.unescapeXml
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
        show(StringEscapeUtils.unescapeXml("&#144308;"));
        show(StringEscapeUtils.unescapeXml("a b c &#144308;"));
        show(StringEscapeUtils.unescapeXml("&#144308;x"));
    }
}
```

## 逐行核对返回值

```text
[𣎴]
[a b c 𣎴]
[𣎴x]
```

最后一行是本站追加的对照。原调用 `StringEscapeUtils.unescapeXml("&#144308;")` 改为 `StringEscapeUtils.unescapeXml("&#144308;x")` 后，返回 `𣎴x`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [还原 JSON 字符串转义（StringEscapeUtils.unescapeJson）](/zh/blog/java-api-stringescapeutils-unescapejson/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`StringEscapeUtils.unescapeXml("&#144308;")` 返回 `"𣎴"`，长度为 2。再看 `StringEscapeUtils.unescapeXml("")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringEscapeUtils.unescapeXml` 用在自己的数据里，哪一种输入必须与 `𣎴` 对应的情况分开处理？
