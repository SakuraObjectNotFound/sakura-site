---
title: "衡量相似拼写的匹配程度（StringUtils.getJaroWinklerDistance）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.getJaroWinklerDistance 衡量相似拼写的匹配程度。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-03-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-03-19，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.getJaroWinklerDistance("fly", "ant")` 得到 `0.0`，而 `StringUtils.getJaroWinklerDistance("frog", "fog")` 得到 `0.93`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.getJaroWinklerDistance
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.getJaroWinklerDistance("fly", "ant")` 改为 `StringUtils.getJaroWinklerDistance("flyx", "ant")` 后，返回 `0.0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [限定可打印 ASCII 字符（StringUtils.isAsciiPrintable）](/zh/blog/java-api-stringutils-isasciiprintable/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
再试一次相邻的两处匹配，并保留原始下标。查找结果用于切片或高亮时，调用方还需要处理匹配失败的返回值。

## 思考
把 `StringUtils.getJaroWinklerDistance` 用在自己的数据里，哪一种输入必须与 `0.0` 对应的情况分开处理？
