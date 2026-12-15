---
title: "检查字符串是否只含空白字符（StringUtils.isWhitespace）"
description: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isWhitespace(\"\") 得到 true，StringUtils.isWhitespace(\"a\") 得到 false。"
pubDate: 2026-06-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isWhitespace("")` 得到 `true`，而 `StringUtils.isWhitespace("a")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isWhitespace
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
        show(StringUtils.isWhitespace(""));
        show(StringUtils.isWhitespace("a"));
        show(StringUtils.isWhitespace(" a "));
        show(StringUtils.isWhitespace("x"));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[false]
[false]
```

最后一行是本站追加的对照。原调用 `StringUtils.isWhitespace("")` 改为 `StringUtils.isWhitespace("x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [为空字符串选择备用值（StringUtils.defaultIfEmpty）](/zh/blog/java-api-stringutils-defaultifempty/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

把 `StringUtils.isWhitespace` 放进 `if`，`StringUtils.isWhitespace("")` 会进入分支，`StringUtils.isWhitespace("é")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isWhitespace` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
