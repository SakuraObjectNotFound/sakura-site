---
title: "检查子串是否出现（StringUtils.contains）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.contains(\"\", \"\") 得到 true，StringUtils.contains(\"\", \"a\") 得到 false。空字符串往这一站，方法名够解释吗？"
pubDate: 2026-04-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.contains("", "")` 得到 `true`，而 `StringUtils.contains("", "a")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.contains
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
        show(StringUtils.contains("", ""));
        show(StringUtils.contains("", "a"));
        show(StringUtils.contains("abc", 'c'));
        show(StringUtils.contains("x", ""));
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

最后一行是本站追加的对照。原调用 `StringUtils.contains("", "")` 改为 `StringUtils.contains("x", "")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [给顺序字符匹配打分（StringUtils.getFuzzyDistance）](/zh/blog/java-api-stringutils-getfuzzydistance/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

把 `StringUtils.contains` 放进 `if`，`StringUtils.contains("", "")` 会进入分支，`StringUtils.contains("", " ")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.contains` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
