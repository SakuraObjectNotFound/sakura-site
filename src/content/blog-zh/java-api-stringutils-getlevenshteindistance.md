---
title: "计算字符编辑距离（StringUtils.getLevenshteinDistance）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.getLevenshteinDistance(\"\", \"\") 得到 0，StringUtils.getLevenshteinDistance(\"\", \"a\") 得到 1。"
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.getLevenshteinDistance("", "")` 得到 `0`，而 `StringUtils.getLevenshteinDistance("", "a")` 得到 `1`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.getLevenshteinDistance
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
        show(StringUtils.getLevenshteinDistance("", ""));
        show(StringUtils.getLevenshteinDistance("", "a"));
        show(StringUtils.getLevenshteinDistance("b", "a", 0));
        show(StringUtils.getLevenshteinDistance("x", ""));
    }
}
```

## 逐行核对返回值

```text
[0]
[1]
[-1]
[1]
```

最后一行是本站追加的对照。原调用 `StringUtils.getLevenshteinDistance("", "")` 改为 `StringUtils.getLevenshteinDistance("x", "")` 后，返回 `1`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [按库的相等规则比较输入（StringUtils.equals）](/zh/blog/java-api-stringutils-equals/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

给 `show` 加上类型输出后，`StringUtils.getLevenshteinDistance("", "a")` 传进来的是 `Integer` 值 `1`，`StringUtils.getLevenshteinDistance("", "Aa")` 传进来的是 `Integer` 值 `2`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `StringUtils.getLevenshteinDistance` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
