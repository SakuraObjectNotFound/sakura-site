---
title: "查找任意一个候选字符或文本（StringUtils.containsAny）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.containsAny(\"\", \"\") 得到 false，StringUtils.containsAny(\"abc\", \"d\", \"abc\") 得到 true。"
pubDate: 2026-05-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.containsAny("", "")` 得到 `false`，而 `StringUtils.containsAny("abc", "d", "abc")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.containsAny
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
        show(StringUtils.containsAny("", ""));
        show(StringUtils.containsAny("abc", "d", "abc"));
        show(StringUtils.containsAny("", (char[]) null));
        show(StringUtils.containsAny("x", ""));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
[false]
```

最后一行是本站追加的对照。原调用 `StringUtils.containsAny("", "")` 改为 `StringUtils.containsAny("x", "")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [检查是否存在空字段（StringUtils.isAnyEmpty）](/zh/blog/java-api-stringutils-isanyempty/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

把 `StringUtils.containsAny` 放进 `if`，`StringUtils.containsAny("abc", "d", "abc")` 会进入分支，`StringUtils.containsAny("ab", "")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.containsAny` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
