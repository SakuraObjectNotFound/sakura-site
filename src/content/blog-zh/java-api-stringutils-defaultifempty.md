---
title: "为空字符串选择备用值（StringUtils.defaultIfEmpty）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.defaultIfEmpty(\"\", \"NULL\") 得到 NULL，StringUtils.defaultIfEmpty(\"abc\", \"NULL\") 得到 abc。长度为零的字符串也有戏份。"
pubDate: 2026-06-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.defaultIfEmpty("", "NULL")` 得到 `NULL`，而 `StringUtils.defaultIfEmpty("abc", "NULL")` 得到 `abc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.defaultIfEmpty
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
        show(StringUtils.defaultIfEmpty("", "NULL"));
        show(StringUtils.defaultIfEmpty("abc", "NULL"));
        show(StringUtils.defaultIfEmpty("", (String) null));
        show(StringUtils.defaultIfEmpty("x", "NULL"));
    }
}
```

## 逐行核对返回值

```text
[NULL]
[abc]
[null]
[x]
```

最后一行是本站追加的对照。原调用 `StringUtils.defaultIfEmpty("", "NULL")` 改为 `StringUtils.defaultIfEmpty("x", "NULL")` 后，返回 `x`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [将文本转换为大写（StringUtils.upperCase）](/zh/blog/java-api-stringutils-uppercase/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`StringUtils.defaultIfEmpty("", "NULL")` 返回 `"NULL"`，长度为 4。再看 `StringUtils.defaultIfEmpty(" ", "NULL")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.defaultIfEmpty` 用在自己的数据里，哪一种输入必须与 `NULL` 对应的情况分开处理？
