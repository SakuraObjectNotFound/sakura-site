---
title: "检查子串是否出现（StringUtils.contains）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.contains 检查子串是否出现。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-04-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.contains("", "")` 得到 `true`，而 `StringUtils.contains("", "a")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.contains
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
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
        show(StringUtils.contains("", ""));
        show(StringUtils.contains("", "a"));
        show(StringUtils.contains("abc", 'c'));
        show(StringUtils.contains("x", ""));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[true]
[true]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.contains("", "")` 改为 `StringUtils.contains("x", "")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [给顺序字符匹配打分（StringUtils.getFuzzyDistance）](/zh/blog/java-api-stringutils-getfuzzydistance/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
再试一次相邻的两处匹配，并保留原始下标。查找结果用于切片或高亮时，调用方还需要处理匹配失败的返回值。

## 思考
把 `StringUtils.contains` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
