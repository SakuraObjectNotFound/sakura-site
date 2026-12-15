---
title: "取最后一个分隔符之前的文本（StringUtils.substringBeforeLast）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.substringBeforeLast(\"a\", \"\") 得到 a，StringUtils.substringBeforeLast(\"foo\", \"b\") 得到 foo。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.substringBeforeLast("a", "")` 得到 `a`，而 `StringUtils.substringBeforeLast("foo", "b")` 得到 `foo`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.substringBeforeLast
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
        show(StringUtils.substringBeforeLast("a", ""));
        show(StringUtils.substringBeforeLast("foo", "b"));
        show(StringUtils.substringBeforeLast("foo", "o"));
        show(StringUtils.substringBeforeLast("ax", ""));
    }
}
```

## 逐行核对返回值

```text
[a]
[foo]
[fo]
[ax]
```

最后一行是本站追加的对照。原调用 `StringUtils.substringBeforeLast("a", "")` 改为 `StringUtils.substringBeforeLast("ax", "")` 后，返回 `ax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [为字段补齐左边（StringUtils.leftPad）](/zh/blog/java-api-stringutils-leftpad/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`StringUtils.substringBeforeLast("a", "")` 返回 `"a"`，长度为 1。再看 `StringUtils.substringBeforeLast("a", "a")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.substringBeforeLast` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
