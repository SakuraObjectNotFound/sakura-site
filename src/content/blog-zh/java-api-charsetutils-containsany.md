---
title: "查找任意一个候选字符或文本（CharSetUtils.containsAny）"
description: "用 Apache Commons Lang 3.17.0 的 CharSetUtils.containsAny 查找任意一个候选字符或文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-07-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharSetUtils.containsAny("")` 得到 `false`，而 `CharSetUtils.containsAny("hello", "el")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharSetUtils.containsAny
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharSetUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharSetUtils.containsAny(""));
        show(CharSetUtils.containsAny("hello", "el"));
        show(CharSetUtils.containsAny("hello", "a-e"));
        show(CharSetUtils.containsAny("x"));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[false]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `CharSetUtils.containsAny("")` 改为 `CharSetUtils.containsAny("x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [统计字符集合的命中数（CharSetUtils.count）](/zh/blog/java-api-charsetutils-count/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
再试一次相邻的两处匹配，并保留原始下标。查找结果用于切片或高亮时，调用方还需要处理匹配失败的返回值。

## 思考
把 `CharSetUtils.containsAny` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
