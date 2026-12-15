---
title: "推断数值文本的合适类型（NumberUtils.createNumber）"
description: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.createNumber(\"0\") 得到 0，NumberUtils.createNumber(\"2.\") 得到 2.0。"
pubDate: 2026-09-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.createNumber("0")` 得到 `0`，而 `NumberUtils.createNumber("2.")` 得到 `2.0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.createNumber
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.createNumber("0"));
        show(NumberUtils.createNumber("2."));
        show(NumberUtils.createNumber("0.0"));
        show(NumberUtils.createNumber("1"));
    }
}
```

## 逐行核对返回值

```text
[0]
[2.0]
[0.0]
[1]
```

最后一行是本站追加的对照。原调用 `NumberUtils.createNumber("0")` 改为 `NumberUtils.createNumber("1")` 后，返回 `1`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [解析任意精度整数文本（NumberUtils.createBigInteger）](/zh/blog/java-api-numberutils-createbiginteger/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

`NumberUtils.createNumber("0")` 得到 `0`。我又试了 `NumberUtils.createNumber("")`，这次抛出了 `NumberFormatException`。如果调用方只在拿到返回值后才做校验，这个输入会直接跳过校验。可以用 `assertThrows` 单独保留这条用例。

## 思考

把 `NumberUtils.createNumber` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
