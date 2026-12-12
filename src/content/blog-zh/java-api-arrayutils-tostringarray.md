---
title: "将数组元素转换为文本（ArrayUtils.toStringArray）"
description: "用 Apache Commons Lang 3.17.0 的 ArrayUtils.toStringArray 将数组元素转换为文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-05-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-05-20，本文首次发布于 2026-12-12。

先观察前两次调用。`ArrayUtils.toStringArray(null)` 得到 `null`，而 `ArrayUtils.toStringArray(new Object[0])` 得到 `[]`。这对输入可以作为升级库时最小的一组检查。

## 运行 ArrayUtils.toStringArray
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ArrayUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ArrayUtils.toStringArray(null));
        show(ArrayUtils.toStringArray(new Object[0]));
        show(ArrayUtils.toStringArray(new Object[0], ""));
        show(ArrayUtils.toStringArray(new Object[0], "x"));
    }
}
```

## 逐行核对返回值

```text
[null]
[[]]
[[]]
[[]]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `ArrayUtils.toStringArray(new Object[0], "")` 改为 `ArrayUtils.toStringArray(new Object[0], "x")` 后，返回 `[]`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ArrayUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [判断两个数组的运行时类型（ArrayUtils.isSameType）](/zh/blog/java-api-arrayutils-issametype/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
将这些调用放到真正读写该值的边界，连同预期返回值一起保留。升级依赖时用相同输入再跑一次，就能定位是哪一步改变了行为。

## 思考
把 `ArrayUtils.toStringArray` 用在自己的数据里，哪一种输入必须与 `null` 对应的情况分开处理？
