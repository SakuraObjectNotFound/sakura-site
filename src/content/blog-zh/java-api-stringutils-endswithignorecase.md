---
title: "忽略大小写匹配后缀（StringUtils.endsWithIgnoreCase）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.endsWithIgnoreCase(\"ABCDEF\", \"def\") 得到 true，StringUtils.endsWithIgnoreCase(\"ABCDEF\", \"cde\") 得到 false。方法只点一次名，参数轮流上场。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.endsWithIgnoreCase("ABCDEF", "def")` 得到 `true`，而 `StringUtils.endsWithIgnoreCase("ABCDEF", "cde")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.endsWithIgnoreCase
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
        show(StringUtils.endsWithIgnoreCase("ABCDEF", "def"));
        show(StringUtils.endsWithIgnoreCase("ABCDEF", "cde"));
        show(StringUtils.endsWithIgnoreCase("abcdef", "def"));
        show(StringUtils.endsWithIgnoreCase("ABCDEFa", "def"));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[true]
[false]
```

最后一行是本站追加的对照。原调用 `StringUtils.endsWithIgnoreCase("ABCDEF", "def")` 改为 `StringUtils.endsWithIgnoreCase("ABCDEFa", "def")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsStartsEndsWithTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsStartsEndsWithTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [映射或删除指定字符（StringUtils.replaceChars）](/zh/blog/java-api-stringutils-replacechars/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

把 `StringUtils.endsWithIgnoreCase` 放进 `if`，`StringUtils.endsWithIgnoreCase("ABCDEF", "")` 会进入分支，`StringUtils.endsWithIgnoreCase("ABCDEF", "cde")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.endsWithIgnoreCase` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
