---
title: "将符号复制到另一数值（MathUtils.copySign）"
description: "用 Apache Commons Math 3.6.1 的 MathUtils.copySign 将符号复制到另一数值。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-03-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-03-16，本文首次发布于 2026-12-12。

先观察前两次调用。`MathUtils.copySign(1, 0)` 得到 `1`，而 `MathUtils.copySign(1, -2)` 得到 `-1`。这对输入可以作为升级库时最小的一组检查。

## 运行 MathUtils.copySign
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `MathUtils.copySign(1, 0)` 改为 `MathUtils.copySign(2, 0)` 后，返回 `2`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · MathUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/MathUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
给同一运算再加一个靠近表示边界的值，区分正常返回、舍入和异常。将这些分支记录在解析器或计算器的入口。

## 思考
把 `MathUtils.copySign` 用在自己的数据里，哪一种输入必须与 `1` 对应的情况分开处理？
