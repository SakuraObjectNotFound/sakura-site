---
title: "检查多个候选后缀（StringUtils.endsWithAny）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.endsWithAny 检查多个候选后缀。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.endsWithAny("abcXYZ", "")` 得到 `true`，而 `StringUtils.endsWithAny("abcXYZ", null)` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.endsWithAny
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
        show(StringUtils.endsWithAny("abcXYZ", ""));
        show(StringUtils.endsWithAny("abcXYZ", null));
        show(StringUtils.endsWithAny("abcXYZ", "def", "XYZ"));
        show(StringUtils.endsWithAny("abcXYZx", ""));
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

最后一行是本站追加的对照。原调用 `StringUtils.endsWithAny("abcXYZ", "")` 改为 `StringUtils.endsWithAny("abcXYZx", "")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsStartsEndsWithTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsStartsEndsWithTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [忽略大小写后按需补齐后缀（StringUtils.appendIfMissingIgnoreCase）](/zh/blog/java-api-stringutils-appendifmissingignorecase/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
再试一次相邻的两处匹配，并保留原始下标。查找结果用于切片或高亮时，调用方还需要处理匹配失败的返回值。

## 思考
把 `StringUtils.endsWithAny` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
