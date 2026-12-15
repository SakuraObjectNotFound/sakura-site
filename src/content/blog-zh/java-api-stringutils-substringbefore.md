---
title: "取第一个分隔符之前的文本（StringUtils.substringBefore）"
description: "两个调用放到一起，比背签名管用。用 Apache Commons Lang 3.17.0 试一次，StringUtils.substringBefore(\"foo\", 0) 得到 foo，StringUtils.substringBefore(\"abc\", 0) 得到 abc。"
pubDate: 2026-01-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.substringBefore("foo", 0)` 得到 `foo`，而 `StringUtils.substringBefore("abc", 0)` 得到 `abc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.substringBefore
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
        show(StringUtils.substringBefore("foo", 0));
        show(StringUtils.substringBefore("abc", 0));
        show(StringUtils.substringBefore("abc", "c"));
        show(StringUtils.substringBefore("foox", 0));
    }
}
```

## 逐行核对返回值

```text
[foo]
[abc]
[ab]
[foox]
```

最后一行是本站追加的对照。原调用 `StringUtils.substringBefore("foo", 0)` 改为 `StringUtils.substringBefore("foox", 0)` 后，返回 `foox`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`StringUtils.substringBefore("foo", 0)` 返回 `"foo"`，长度为 3。再看 `StringUtils.substringBefore("", 0)`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.substringBefore` 用在自己的数据里，哪一种输入必须与 `foo` 对应的情况分开处理？
