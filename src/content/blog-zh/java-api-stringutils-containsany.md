---
title: "查找任意一个候选字符或文本（StringUtils.containsAny）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.containsAny 查找任意一个候选字符或文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-05-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-05-11，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.containsAny("", "")` 得到 `false`，而 `StringUtils.containsAny("abc", "d", "abc")` 得到 `true`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.containsAny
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
        show(StringUtils.containsAny("", ""));
        show(StringUtils.containsAny("abc", "d", "abc"));
        show(StringUtils.containsAny("", (char[]) null));
        show(StringUtils.containsAny("x", ""));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
[false]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.containsAny("", "")` 改为 `StringUtils.containsAny("x", "")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [检查是否存在空字段（StringUtils.isAnyEmpty）](/zh/blog/java-api-stringutils-isanyempty/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
再试一次相邻的两处匹配，并保留原始下标。查找结果用于切片或高亮时，调用方还需要处理匹配失败的返回值。

## 思考
把 `StringUtils.containsAny` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
