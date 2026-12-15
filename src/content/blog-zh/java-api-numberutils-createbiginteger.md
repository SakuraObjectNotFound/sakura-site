---
title: "解析任意精度整数文本（NumberUtils.createBigInteger）"
description: "用 Apache Commons Lang 3.17.0 试一次，NumberUtils.createBigInteger(\"0\") 得到 0，NumberUtils.createBigInteger(\"#ff\") 得到 255。两个例子轮番上阵，看看直觉能守住几轮。"
pubDate: 2026-07-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.createBigInteger("0")` 得到 `0`，而 `NumberUtils.createBigInteger("#ff")` 得到 `255`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.createBigInteger
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.math.BigInteger;
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.createBigInteger("0"));
        show(NumberUtils.createBigInteger("#ff"));
        show(NumberUtils.createBigInteger("-0377"));
        show(NumberUtils.createBigInteger("1"));
    }
}
```

## 逐行核对返回值

```text
[0]
[255]
[-255]
[1]
```

最后一行是本站追加的对照。原调用 `NumberUtils.createBigInteger("0")` 改为 `NumberUtils.createBigInteger("1")` 后，返回 `1`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [从文本读取长整数（NumberUtils.toLong）](/zh/blog/java-api-numberutils-tolong/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

`NumberUtils.createBigInteger("0")` 得到 `0`。我又试了 `NumberUtils.createBigInteger("")`，这次抛出了 `NumberFormatException`。如果调用方只在拿到返回值后才做校验，这个输入会直接跳过校验。可以用 `assertThrows` 单独保留这条用例。

## 思考

把 `NumberUtils.createBigInteger` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
