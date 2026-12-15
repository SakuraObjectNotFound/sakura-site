---
title: "解开脚本字符串里的转义（StringEscapeUtils.unescapeEcmaScript）"
description: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeEcmaScript(\"8lvc1u+6B#-I\") 得到 8lvc1u+6B#-I，StringEscapeUtils.unescapeEcmaScript(null) 得到 null。"
pubDate: 2026-02-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` 得到 `8lvc1u+6B#-I`，而 `StringEscapeUtils.unescapeEcmaScript(null)` 得到 `null`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringEscapeUtils.unescapeEcmaScript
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
        show(StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I"));
        show(StringEscapeUtils.unescapeEcmaScript(null));
        show(StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-Ix"));
    }
}
```

## 逐行核对返回值

```text
[8lvc1u+6B#-I]
[null]
[8lvc1u+6B#-Ix]
```

最后一行是本站追加的对照。原调用 `StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` 改为 `StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-Ix")` 后，返回 `8lvc1u+6B#-Ix`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [为 HTML 3 内容转义（StringEscapeUtils.escapeHtml3）](/zh/blog/java-api-stringescapeutils-escapehtml3/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

`StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` 返回 `"8lvc1u+6B#-I"`，长度为 12。再看 `StringEscapeUtils.unescapeEcmaScript("")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringEscapeUtils.unescapeEcmaScript` 用在自己的数据里，哪一种输入必须与 `8lvc1u+6B#-I` 对应的情况分开处理？
