---
title: "判断字母数字混合字段（StringUtils.isAlphanumeric）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAlphanumeric(\"\") 得到 false，StringUtils.isAlphanumeric(\"a\") 得到 true。"
pubDate: 2026-10-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isAlphanumeric("")` 得到 `false`，而 `StringUtils.isAlphanumeric("a")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isAlphanumeric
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
        show(StringUtils.isAlphanumeric(""));
        show(StringUtils.isAlphanumeric("a"));
        show(StringUtils.isAlphanumeric("hkHKHik6iUGHKJgU7tUJgKJGI87GIkug"));
        show(StringUtils.isAlphanumeric("x"));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[true]
```

最后一行是本站追加的对照。原调用 `StringUtils.isAlphanumeric("")` 改为 `StringUtils.isAlphanumeric("x")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [检查输入是否全为数字字符（StringUtils.isNumeric）](/zh/blog/java-api-stringutils-isnumeric/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

把 `StringUtils.isAlphanumeric` 放进 `if`，`StringUtils.isAlphanumeric("é")` 会进入分支，`StringUtils.isAlphanumeric("")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isAlphanumeric` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
