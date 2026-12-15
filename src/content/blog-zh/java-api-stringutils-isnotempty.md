---
title: "检查是否存在内容（StringUtils.isNotEmpty）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isNotEmpty(\"\") 得到 false，StringUtils.isNotEmpty(\"a\") 得到 true。"
pubDate: 2026-06-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isNotEmpty("")` 得到 `false`，而 `StringUtils.isNotEmpty("a")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isNotEmpty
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
        show(StringUtils.isNotEmpty(""));
        show(StringUtils.isNotEmpty("a"));
        show(StringUtils.isNotEmpty("  foo  "));
        show(StringUtils.isNotEmpty("x"));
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

最后一行是本站追加的对照。原调用 `StringUtils.isNotEmpty("")` 改为 `StringUtils.isNotEmpty("x")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [删除两端可裁剪字符（StringUtils.trim）](/zh/blog/java-api-stringutils-trim/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

把 `StringUtils.isNotEmpty` 放进 `if`，`StringUtils.isNotEmpty(" ")` 会进入分支，`StringUtils.isNotEmpty("")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isNotEmpty` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
