---
title: "衡量相似拼写的匹配程度（StringUtils.getJaroWinklerDistance）"
description: "写断言前先猜一次，看看库和你有没有默契。用 Apache Commons Lang 3.17.0 试一次，StringUtils.getJaroWinklerDistance(\"fly\", \"ant\") 得到 0.0，StringUtils.getJaroWinklerDistance(\"frog\", \"fog\") 得到 0.93。"
pubDate: 2026-03-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.getJaroWinklerDistance("fly", "ant")` 得到 `0.0`，而 `StringUtils.getJaroWinklerDistance("frog", "fog")` 得到 `0.93`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.getJaroWinklerDistance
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
        show(StringUtils.getJaroWinklerDistance("fly", "ant"));
        show(StringUtils.getJaroWinklerDistance("frog", "fog"));
        show(StringUtils.getJaroWinklerDistance("dwayne", "duane"));
        show(StringUtils.getJaroWinklerDistance("flyx", "ant"));
    }
}
```

## 逐行核对返回值

```text
[0.0]
[0.93]
[0.84]
[0.0]
```

最后一行是本站追加的对照。原调用 `StringUtils.getJaroWinklerDistance("fly", "ant")` 改为 `StringUtils.getJaroWinklerDistance("flyx", "ant")` 后，返回 `0.0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [限定可打印 ASCII 字符（StringUtils.isAsciiPrintable）](/zh/blog/java-api-stringutils-isasciiprintable/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

给 `show` 加上类型输出后，`StringUtils.getJaroWinklerDistance("frog", "fog")` 传进来的是 `Double` 值 `0.93`，`StringUtils.getJaroWinklerDistance("fly", "")` 传进来的是 `Double` 值 `0.0`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `StringUtils.getJaroWinklerDistance` 用在自己的数据里，哪一种输入必须与 `0.0` 对应的情况分开处理？
