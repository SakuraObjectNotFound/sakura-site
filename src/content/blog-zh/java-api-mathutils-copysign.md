---
title: "将符号复制到另一数值（MathUtils.copySign）"
description: "先遮住等号右边，考考肌肉记忆。用 Apache Commons Math 3.6.1 试一次，MathUtils.copySign(1, 0) 得到 1，MathUtils.copySign(1, -2) 得到 -1。"
pubDate: 2026-03-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`MathUtils.copySign(1, 0)` 得到 `1`，而 `MathUtils.copySign(1, -2)` 得到 `-1`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 MathUtils.copySign
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.MathUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(MathUtils.copySign(1, 0));
        show(MathUtils.copySign(1, -2));
        show(MathUtils.copySign(1L, -2L));
        show(MathUtils.copySign(2, 0));
    }
}
```

## 逐行核对返回值

```text
[1]
[-1]
[-1]
[2]
```

最后一行是本站追加的对照。原调用 `MathUtils.copySign(1, 0)` 改为 `MathUtils.copySign(2, 0)` 后，返回 `2`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · MathUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/MathUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

`MathUtils.copySign(1L, -2L)` 和 `MathUtils.copySign(1, -1)` 在屏幕上都写作 `-1`。给 `show` 加一行 `value.getClass().getSimpleName()`，就能看到前者传进来的是 `Long`，后者是 `Integer`。只比对日志会漏掉这层区别。

## 思考

把 `MathUtils.copySign` 用在自己的数据里，哪一种输入必须与 `1` 对应的情况分开处理？
