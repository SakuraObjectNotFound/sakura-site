---
title: "计算集合分组数（CombinatoricsUtils.stirlingS2）"
description: "写断言前先猜一次，看看库和你有没有默契。用 Apache Commons Math 3.6.1 试一次，CombinatoricsUtils.stirlingS2(0, 0) 得到 1，CombinatoricsUtils.stirlingS2( 6, 3) 得到 90。"
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`CombinatoricsUtils.stirlingS2(0, 0)` 得到 `1`，而 `CombinatoricsUtils.stirlingS2( 6, 3)` 得到 `90`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CombinatoricsUtils.stirlingS2
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.CombinatoricsUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CombinatoricsUtils.stirlingS2(0, 0));
        show(CombinatoricsUtils.stirlingS2( 6, 3));
        show(CombinatoricsUtils.stirlingS2( 8, 5));
        show(CombinatoricsUtils.stirlingS2( 7, 3));
    }
}
```

## 逐行核对返回值

```text
[1]
[90]
[1050]
[301]
```

最后一行是本站追加的对照。原调用 `CombinatoricsUtils.stirlingS2( 6, 3)` 改为 `CombinatoricsUtils.stirlingS2( 7, 3)` 后，返回 `301`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · CombinatoricsUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/CombinatoricsUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

给 `show` 加上类型输出后，`CombinatoricsUtils.stirlingS2( 6, 3)` 传进来的是 `Long` 值 `90`，`CombinatoricsUtils.stirlingS2( 7, 3)` 传进来的是 `Long` 值 `301`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `CombinatoricsUtils.stirlingS2` 用在自己的数据里，哪一种输入必须与 `1` 对应的情况分开处理？
