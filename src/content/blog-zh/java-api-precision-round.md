---
title: "对小数按指定位数舍入（Precision.round）"
description: "用 Apache Commons Math 3.6.1 试一次，Precision.round(0.0, 2) 得到 0.0，Precision.round(39.245, 2) 得到 39.25。这道题允许开卷，答案就在调用旁边。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`Precision.round(0.0, 2)` 得到 `0.0`，而 `Precision.round(39.245, 2)` 得到 `39.25`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 Precision.round
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.Precision;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Precision.round(0.0, 2));
        show(Precision.round(39.245, 2));
        show(Precision.round(30.095d, 2));
        show(Precision.round(0.0, 3));
    }
}
```

## 逐行核对返回值

```text
[0.0]
[39.25]
[30.1]
[0.0]
```

最后一行是本站追加的对照。原调用 `Precision.round(0.0, 2)` 改为 `Precision.round(0.0, 3)` 后，返回 `0.0`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · PrecisionTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/PrecisionTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [让两个 NaN 参与相等比较（Precision.equalsIncludingNaN）](/zh/blog/java-api-precision-equalsincludingnan/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

只拿到结果 `30.1`，我分不出调用方传的是 `Precision.round(30.095d, 2)` 里的参数，还是 `Precision.round(30.095d, 1)` 里的参数。如果要追查输入在哪一步丢了差异，我会在调用 `Precision.round` 前就把这两个样例分开。

## 思考

把 `Precision.round` 用在自己的数据里，哪一种输入必须与 `0.0` 对应的情况分开处理？
