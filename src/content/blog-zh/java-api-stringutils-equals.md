---
title: "按库的相等规则比较输入（StringUtils.equals）"
description: "用 Apache Commons Codec 1.17.1 的 StringUtils.equals 按库的相等规则比较输入。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
---

`StringUtils.equals(null, null)` 得到 `true`，而 `StringUtils.equals(null, "abc")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.equals
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.equals(null, null));
        show(StringUtils.equals(null, "abc"));
        show(StringUtils.equals("abcd", "abc"));
        show(StringUtils.equals(null, "abca"));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[false]
[false]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.equals(null, "abc")` 改为 `StringUtils.equals(null, "abca")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Codec · StringUtilsTest.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [返回首个不一致位置（StringUtils.indexOfDifference）](/zh/blog/java-api-stringutils-indexofdifference/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
再试一次相邻的两处匹配，并保留原始下标。查找结果用于切片或高亮时，调用方还需要处理匹配失败的返回值。

## 思考
把 `StringUtils.equals` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
