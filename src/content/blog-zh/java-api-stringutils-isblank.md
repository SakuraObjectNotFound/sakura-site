---
title: "识别只含空白的输入（StringUtils.isBlank）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.isBlank(\"\") 得到 true，StringUtils.isBlank(\"a\") 得到 false。长度为零的字符串也有戏份。"
pubDate: 2026-01-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isBlank("")` 得到 `true`，而 `StringUtils.isBlank("a")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isBlank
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
        show(StringUtils.isBlank(""));
        show(StringUtils.isBlank("a"));
        show(StringUtils.isBlank("  foo  "));
        show(StringUtils.isBlank("x"));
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

最后一行是本站追加的对照。原调用 `StringUtils.isBlank("")` 改为 `StringUtils.isBlank("x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [取第一个分隔符之前的文本（StringUtils.substringBefore）](/zh/blog/java-api-stringutils-substringbefore/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

把 `StringUtils.isBlank` 放进 `if`，`StringUtils.isBlank("")` 会进入分支，`StringUtils.isBlank("é")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isBlank` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
