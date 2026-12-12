---
title: "计算字符编辑距离（StringUtils.getLevenshteinDistance）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.getLevenshteinDistance 计算字符编辑距离。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-12-07，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.getLevenshteinDistance("", "")` 得到 `0`，而 `StringUtils.getLevenshteinDistance("", "a")` 得到 `1`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.getLevenshteinDistance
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
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.getLevenshteinDistance("", "")` 改为 `StringUtils.getLevenshteinDistance("x", "")` 后，返回 `1`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [按库的相等规则比较输入（StringUtils.equals）](/zh/blog/java-api-stringutils-equals/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
再试一次相邻的两处匹配，并保留原始下标。查找结果用于切片或高亮时，调用方还需要处理匹配失败的返回值。

## 思考
把 `StringUtils.getLevenshteinDistance` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
