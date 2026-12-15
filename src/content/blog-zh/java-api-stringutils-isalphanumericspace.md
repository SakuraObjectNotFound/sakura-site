---
title: "允许字母数字和普通空格（StringUtils.isAlphanumericSpace）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAlphanumericSpace(\"\") 得到 true，StringUtils.isAlphanumericSpace(\"_\") 得到 false。空字符串往这一站，方法名够解释吗？"
pubDate: 2026-03-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isAlphanumericSpace("")` 得到 `true`，而 `StringUtils.isAlphanumericSpace("_")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isAlphanumericSpace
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
        show(StringUtils.isAlphanumericSpace(""));
        show(StringUtils.isAlphanumericSpace("_"));
        show(StringUtils.isAlphanumericSpace("hkHKHik6iUGHKJgU7tUJgKJGI87GIkug"));
        show(StringUtils.isAlphanumericSpace("x"));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[true]
[true]
```

最后一行是本站追加的对照。原调用 `StringUtils.isAlphanumericSpace("")` 改为 `StringUtils.isAlphanumericSpace("x")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [限定可打印 ASCII 字符（StringUtils.isAsciiPrintable）](/zh/blog/java-api-stringutils-isasciiprintable/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

把 `StringUtils.isAlphanumericSpace` 放进 `if`，`StringUtils.isAlphanumericSpace(" ")` 会进入分支，`StringUtils.isAlphanumericSpace("_")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isAlphanumericSpace` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
