---
title: "忽略大小写后按需补齐后缀（StringUtils.appendIfMissingIgnoreCase）"
description: "空值怎么处理？先让 null 在样例里走一趟。用 Apache Commons Lang 3.17.0 试一次，StringUtils.appendIfMissingIgnoreCase(\"\", \"xyz\") 得到 xyz，StringUtils.appendIfMissingIgnoreCase(\"abc\", null) 得到 abc。"
pubDate: 2026-11-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.appendIfMissingIgnoreCase("", "xyz")` 得到 `xyz`，而 `StringUtils.appendIfMissingIgnoreCase("abc", null)` 得到 `abc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.appendIfMissingIgnoreCase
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
        show(StringUtils.appendIfMissingIgnoreCase("", "xyz"));
        show(StringUtils.appendIfMissingIgnoreCase("abc", null));
        show(StringUtils.appendIfMissingIgnoreCase("abc", "xyz"));
        show(StringUtils.appendIfMissingIgnoreCase("x", "xyz"));
    }
}
```

## 逐行核对返回值

```text
[xyz]
[abc]
[abcxyz]
[xxyz]
```

最后一行是本站追加的对照。原调用 `StringUtils.appendIfMissingIgnoreCase("", "xyz")` 改为 `StringUtils.appendIfMissingIgnoreCase("x", "xyz")` 后，返回 `xxyz`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [忽略大小写从尾端查找（StringUtils.lastIndexOfIgnoreCase）](/zh/blog/java-api-stringutils-lastindexofignorecase/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`StringUtils.appendIfMissingIgnoreCase("", "xyz")` 返回 `"xyz"`，长度为 3。再看 `StringUtils.appendIfMissingIgnoreCase("", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.appendIfMissingIgnoreCase` 用在自己的数据里，哪一种输入必须与 `xyz` 对应的情况分开处理？
