---
title: "计算对数（FastMath.log）"
description: "用 Apache Commons Math 3.6.1 的 FastMath.log 计算对数。比较 3 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-09-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-09-11，本文首次发布于 2026-12-12。

先观察前两次调用。`FastMath.log(2, 4)` 得到 `2.0`，而 `FastMath.log(2, 8)` 得到 `3.0`。这对输入可以作为升级库时最小的一组检查。

## 运行 FastMath.log
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.FastMath;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(FastMath.log(2, 4));
        show(FastMath.log(2, 8));
        show(FastMath.log(3, 4));
    }
}
```

## 逐行核对返回值

```text
[2.0]
[3.0]
[1.2618595071429148]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `FastMath.log(2, 4)` 改为 `FastMath.log(3, 4)` 后，返回 `1.2618595071429148`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [将符号复制到另一数值（FastMath.copySign）](/zh/blog/java-api-fastmath-copysign/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
给同一运算再加一个靠近表示边界的值，区分正常返回、舍入和异常。将这些分支记录在解析器或计算器的入口。

## 思考
把 `FastMath.log` 用在自己的数据里，哪一种输入必须与 `2.0` 对应的情况分开处理？
