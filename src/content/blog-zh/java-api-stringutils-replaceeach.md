---
title: "应用一组替换规则（StringUtils.replaceEach）"
description: "轮到 null 露面，先看看哪边接住了它。用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceEach(\"abc\", new String[]{\"a\", \"b\"}, new String[]{\"b\", \"c\"}) 得到 bcc，StringUtils.replaceEach(null, new String[]{\"a\"}, new String[]{\"b\"}) 得到 null。"
pubDate: 2026-10-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"})` 得到 `bcc`，而 `StringUtils.replaceEach(null, new String[]{"a"}, new String[]{"b"})` 得到 `null`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.replaceEach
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
        show(StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"}));
        show(StringUtils.replaceEach(null, new String[]{"a"}, new String[]{"b"}));
        show(StringUtils.replaceEach("abca", new String[]{"a", "b"}, new String[]{"b", "c"}));
    }
}
```

## 逐行核对返回值

```text
[bcc]
[null]
[bccb]
```

最后一行是本站追加的对照。原调用 `StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"})` 改为 `StringUtils.replaceEach("abca", new String[]{"a", "b"}, new String[]{"b", "c"})` 后，返回 `bccb`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [多轮应用成组替换规则（StringUtils.replaceEachRepeatedly）](/zh/blog/java-api-stringutils-replaceeachrepeatedly/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"})` 返回 `"bcc"`，长度为 3。再看 `StringUtils.replaceEach("", new String[]{"a", "b"}, new String[]{"b", "c"})`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.replaceEach` 用在自己的数据里，哪一种输入必须与 `bcc` 对应的情况分开处理？
