---
title: "忽略大小写匹配多项候选（StringUtils.containsAnyIgnoreCase）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.containsAnyIgnoreCase(\"\", new String[0]) 得到 false，StringUtils.containsAnyIgnoreCase(\"abc\", \"d\", \"abc\") 得到 true。两枚引号中间，藏着一个值得测的边界。"
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.containsAnyIgnoreCase("", new String[0])` 得到 `false`，而 `StringUtils.containsAnyIgnoreCase("abc", "d", "abc")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.containsAnyIgnoreCase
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
        show(StringUtils.containsAnyIgnoreCase("", new String[0]));
        show(StringUtils.containsAnyIgnoreCase("abc", "d", "abc"));
        show(StringUtils.containsAnyIgnoreCase("hello, goodbye", new String[] { "Hello", "Goodbye" }));
        show(StringUtils.containsAnyIgnoreCase("x", new String[0]));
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

最后一行是本站追加的对照。原调用 `StringUtils.containsAnyIgnoreCase("", new String[0])` 改为 `StringUtils.containsAnyIgnoreCase("x", new String[0])` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [定位首个超出字符集的位置（StringUtils.indexOfAnyBut）](/zh/blog/java-api-stringutils-indexofanybut/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

把 `StringUtils.containsAnyIgnoreCase` 放进 `if`，`StringUtils.containsAnyIgnoreCase("abc", "d", "abc")` 会进入分支，`StringUtils.containsAnyIgnoreCase("", "d", "abc")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.containsAnyIgnoreCase` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
