---
title: "截取字符序列的一段（CharSequenceUtils.subSequence）"
description: "给这位工具类同事做个两分钟面试。用 Apache Commons Lang 3.17.0 试一次，CharSequenceUtils.subSequence(\"012\", 0) 得到 012，CharSequenceUtils.subSequence(\"012\", 2) 得到 2。"
pubDate: 2026-09-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharSequenceUtils.subSequence("012", 0)` 得到 `012`，而 `CharSequenceUtils.subSequence("012", 2)` 得到 `2`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharSequenceUtils.subSequence
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharSequenceUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharSequenceUtils.subSequence("012", 0));
        show(CharSequenceUtils.subSequence("012", 2));
        show(CharSequenceUtils.subSequence("012", 1));
        show(CharSequenceUtils.subSequence("13", 0));
    }
}
```

## 逐行核对返回值

```text
[012]
[2]
[12]
[13]
```

最后一行是本站追加的对照。原调用 `CharSequenceUtils.subSequence("012", 0)` 改为 `CharSequenceUtils.subSequence("13", 0)` 后，返回 `13`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharSequenceUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSequenceUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

`CharSequenceUtils.subSequence("012", 2)` 得到 `"2"`。我又试了 `CharSequenceUtils.subSequence("", 2)`，这次抛出了 `StringIndexOutOfBoundsException`。如果调用方只在拿到返回值后才做校验，这个输入会直接跳过校验。可以用 `assertThrows` 单独保留这条用例。

## 思考

把 `CharSequenceUtils.subSequence` 用在自己的数据里，哪一种输入必须与 `012` 对应的情况分开处理？
