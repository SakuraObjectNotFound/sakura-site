---
title: "取最后一个分隔符之后的文本（StringUtils.substringAfterLast）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.substringAfterLast(\"abc\", \"a\") 得到 bc，StringUtils.substringAfterLast(\"\", 0) 得到 \"\"。长度为零的字符串也有戏份。"
pubDate: 2026-10-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.substringAfterLast("abc", "a")` 得到 `bc`，而 `StringUtils.substringAfterLast("", 0)` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.substringAfterLast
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
        show(StringUtils.substringAfterLast("abc", "a"));
        show(StringUtils.substringAfterLast("", 0));
        show(StringUtils.substringAfterLast(null, 0));
        show(StringUtils.substringAfterLast("abca", "a"));
    }
}
```

## 逐行核对返回值

```text
[bc]
[]
[null]
[]
```

最后一行是本站追加的对照。原调用 `StringUtils.substringAfterLast("abc", "a")` 改为 `StringUtils.substringAfterLast("abca", "a")` 后，返回 `""`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [检查输入是否全为数字字符（StringUtils.isNumeric）](/zh/blog/java-api-stringutils-isnumeric/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`StringUtils.substringAfterLast("abc", "a")` 返回 `"bc"`，长度为 2。再看 `StringUtils.substringAfterLast("abc", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.substringAfterLast` 用在自己的数据里，哪一种输入必须与 `bc` 对应的情况分开处理？
