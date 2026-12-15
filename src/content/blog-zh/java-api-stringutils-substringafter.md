---
title: "取第一个分隔符之后的文本（StringUtils.substringAfter）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.substringAfter(\"abc\", \"\") 得到 abc，StringUtils.substringAfter(\"abc\", \"a\") 得到 bc。"
pubDate: 2026-10-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.substringAfter("abc", "")` 得到 `abc`，而 `StringUtils.substringAfter("abc", "a")` 得到 `bc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.substringAfter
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
        show(StringUtils.substringAfter("abc", ""));
        show(StringUtils.substringAfter("abc", "a"));
        show(StringUtils.substringAfter("", 0));
        show(StringUtils.substringAfter("abca", ""));
    }
}
```

## 逐行核对返回值

```text
[abc]
[bc]
[]
[abca]
```

最后一行是本站追加的对照。原调用 `StringUtils.substringAfter("abc", "")` 改为 `StringUtils.substringAfter("abca", "")` 后，返回 `abca`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [替换可跨行的正则匹配（StringUtils.replacePattern）](/zh/blog/java-api-stringutils-replacepattern/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`StringUtils.substringAfter("abc", "")` 返回 `"abc"`，长度为 3。再看 `StringUtils.substringAfter("abc", " ")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.substringAfter` 用在自己的数据里，哪一种输入必须与 `abc` 对应的情况分开处理？
