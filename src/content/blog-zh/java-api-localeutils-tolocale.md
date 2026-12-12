---
title: "从地区标识恢复 Locale（LocaleUtils.toLocale）"
description: "用 Apache Commons Lang 3.17.0 的 LocaleUtils.toLocale 从地区标识恢复 Locale。比较 3 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-02-17，本文首次发布于 2026-12-12。

先观察前两次调用。`LocaleUtils.toLocale("en_001_US_POSIX")` 得到 `en_001_US_POSIX`，而 `LocaleUtils.toLocale(Locale.getDefault())` 得到 `""`。这对输入可以作为升级库时最小的一组检查。

## 运行 LocaleUtils.toLocale
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `LocaleUtils.toLocale("en_001_US_POSIX")` 改为 `LocaleUtils.toLocale("en_001_US_POSIXx")` 后，返回 `en_001_US_POSIXx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · LocaleUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/LocaleUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
将这些调用放到真正读写该值的边界，连同预期返回值一起保留。升级依赖时用相同输入再跑一次，就能定位是哪一步改变了行为。

## 思考
把 `LocaleUtils.toLocale` 用在自己的数据里，哪一种输入必须与 `en_001_US_POSIX` 对应的情况分开处理？
