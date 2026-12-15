---
title: "从地区标识恢复 Locale（LocaleUtils.toLocale）"
description: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，LocaleUtils.toLocale(\"en_001_US_POSIX\") 得到 en_001_US_POSIX，LocaleUtils.toLocale(Locale.getDefault()) 得到 \"\"。"
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`LocaleUtils.toLocale("en_001_US_POSIX")` 得到 `en_001_US_POSIX`，而 `LocaleUtils.toLocale(Locale.getDefault())` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 LocaleUtils.toLocale
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import java.util.Locale;
import org.apache.commons.lang3.LocaleUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(LocaleUtils.toLocale("en_001_US_POSIX"));
        show(LocaleUtils.toLocale(Locale.getDefault()));
        show(LocaleUtils.toLocale("en_001_US_POSIXx"));
    }
}
```

## 逐行核对返回值

```text
[en_001_US_POSIX]
[]
[en_001_US_POSIXx]
```

最后一行是本站追加的对照。原调用 `LocaleUtils.toLocale("en_001_US_POSIX")` 改为 `LocaleUtils.toLocale("en_001_US_POSIXx")` 后，返回 `en_001_US_POSIXx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · LocaleUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/LocaleUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

`LocaleUtils.toLocale("en_001_US_POSIX")` 得到 `en_001_US_POSIX`。我又试了 `LocaleUtils.toLocale("0")`，这次抛出了 `IllegalArgumentException`。如果调用方只在拿到返回值后才做校验，这个输入会直接跳过校验。可以用 `assertThrows` 单独保留这条用例。

## 思考

把 `LocaleUtils.toLocale` 用在自己的数据里，哪一种输入必须与 `en_001_US_POSIX` 对应的情况分开处理？
