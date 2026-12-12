---
title: "对小数按指定位数舍入（Precision.round）"
description: "用 Apache Commons Math 3.6.1 的 Precision.round 对小数按指定位数舍入。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-07-21，本文首次发布于 2026-12-12。

先观察前两次调用。`Precision.round(0.0, 2)` 得到 `0.0`，而 `Precision.round(39.245, 2)` 得到 `39.25`。这对输入可以作为升级库时最小的一组检查。

## 运行 Precision.round
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `Precision.round(0.0, 2)` 改为 `Precision.round(0.0, 3)` 后，返回 `0.0`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · PrecisionTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/PrecisionTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [让两个 NaN 参与相等比较（Precision.equalsIncludingNaN）](/zh/blog/java-api-precision-equalsincludingnan/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
给同一运算再加一个靠近表示边界的值，区分正常返回、舍入和异常。将这些分支记录在解析器或计算器的入口。

## 思考
把 `Precision.round` 用在自己的数据里，哪一种输入必须与 `0.0` 对应的情况分开处理？
