---
title: "提取一个字符（CharUtils.toChar）"
description: "这两个调用看着像双胞胎，返回值也像吗？用 Apache Commons Lang 3.17.0 试一次，CharUtils.toChar(\"A\") 得到 A，CharUtils.toChar(\"BA\") 得到 B。"
pubDate: 2026-05-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharUtils.toChar("A")` 得到 `A`，而 `CharUtils.toChar("BA")` 得到 `B`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharUtils.toChar
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharUtils.toChar("A"));
        show(CharUtils.toChar("BA"));
        show(CharUtils.toChar("", 'X'));
        show(CharUtils.toChar("Ax"));
    }
}
```

## 逐行核对返回值

```text
[A]
[B]
[X]
[A]
```

最后一行是本站追加的对照。原调用 `CharUtils.toChar("A")` 改为 `CharUtils.toChar("Ax")` 后，返回 `A`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [显示字符的 Unicode 转义（CharUtils.unicodeEscaped）](/zh/blog/java-api-charutils-unicodeescaped/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

`CharUtils.toChar("A")` 得到 `'A'`。我又试了 `CharUtils.toChar("")`，这次抛出了 `IllegalArgumentException`。如果调用方只在拿到返回值后才做校验，这个输入会直接跳过校验。可以用 `assertThrows` 单独保留这条用例。

## 思考

把 `CharUtils.toChar` 用在自己的数据里，哪一种输入必须与 `A` 对应的情况分开处理？
