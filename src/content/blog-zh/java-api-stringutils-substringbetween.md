---
title: "取两个边界标记之间的文本（StringUtils.substringBetween）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.substringBetween(\"abca\", \"a\") 得到 bc，StringUtils.substringBetween(\"\", \"\") 得到 \"\"。"
pubDate: 2026-10-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.substringBetween("abca", "a")` 得到 `bc`，而 `StringUtils.substringBetween("", "")` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.substringBetween
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.substringBetween("abca", "a"));
        show(StringUtils.substringBetween("", ""));
        show(StringUtils.substringBetween("", "abc"));
        show(StringUtils.substringBetween("abcaa", "a"));
    }
}
```

## 逐行核对返回值

```text
[bc]
[]
[null]
[bc]
```

最后一行是本站追加的对照。原调用 `StringUtils.substringBetween("abca", "a")` 改为 `StringUtils.substringBetween("abcaa", "a")` 后，返回 `bc`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [替换正则的全部匹配（StringUtils.replaceAll）](/zh/blog/java-api-stringutils-replaceall/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`StringUtils.substringBetween("abca", "a")` 返回 `"bc"`，长度为 2。再看 `StringUtils.substringBetween("abca", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.substringBetween` 用在自己的数据里，哪一种输入必须与 `bc` 对应的情况分开处理？
