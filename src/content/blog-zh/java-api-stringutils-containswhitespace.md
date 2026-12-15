---
title: "检测文本中间的空白（StringUtils.containsWhitespace）"
description: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.containsWhitespace(\"\") 得到 false，StringUtils.containsWhitespace(\" \") 得到 true。"
pubDate: 2026-04-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.containsWhitespace("")` 得到 `false`，而 `StringUtils.containsWhitespace(" ")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.containsWhitespace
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
        show(StringUtils.containsWhitespace(""));
        show(StringUtils.containsWhitespace(" "));
        show(StringUtils.containsWhitespace("a\t"));
        show(StringUtils.containsWhitespace("x"));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[false]
```

最后一行是本站追加的对照。原调用 `StringUtils.containsWhitespace("")` 改为 `StringUtils.containsWhitespace("x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [按区间覆盖原文（StringUtils.overlay）](/zh/blog/java-api-stringutils-overlay/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

把 `StringUtils.containsWhitespace` 放进 `if`，`StringUtils.containsWhitespace("a\t")` 会进入分支，`StringUtils.containsWhitespace("a")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.containsWhitespace` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
