---
title: "定位首个超出字符集的位置（StringUtils.indexOfAnyBut）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.indexOfAnyBut 定位首个超出字符集的位置。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-03-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-03-06，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.indexOfAnyBut("")` 得到 `-1`，而 `StringUtils.indexOfAnyBut("ab", "z")` 得到 `0`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.indexOfAnyBut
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
        show(StringUtils.indexOfAnyBut(""));
        show(StringUtils.indexOfAnyBut("ab", "z"));
        show(StringUtils.indexOfAnyBut("", (String) null));
        show(StringUtils.indexOfAnyBut("x"));
    }
}
```

## 逐行核对返回值

```text
[-1]
[0]
[-1]
[-1]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.indexOfAnyBut("")` 改为 `StringUtils.indexOfAnyBut("x")` 后，返回 `-1`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [找出至少一项空白的表单（StringUtils.isAnyBlank）](/zh/blog/java-api-stringutils-isanyblank/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
再试一次相邻的两处匹配，并保留原始下标。查找结果用于切片或高亮时，调用方还需要处理匹配失败的返回值。

## 思考
把 `StringUtils.indexOfAnyBut` 用在自己的数据里，哪一种输入必须与 `-1` 对应的情况分开处理？
