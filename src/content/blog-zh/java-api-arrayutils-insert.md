---
title: "按下标插入一段元素（ArrayUtils.insert）"
description: "用 Apache Commons Lang 3.17.0 的 ArrayUtils.insert 按下标插入一段元素。比较 3 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-03-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-03-16，本文首次发布于 2026-12-12。

先观察前两次调用。`ArrayUtils.insert(0, new int[0], null)` 得到 `[]`，而 `ArrayUtils.insert(42, (int[]) null, null)` 得到 `null`。这对输入可以作为升级库时最小的一组检查。

## 运行 ArrayUtils.insert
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
        show(ArrayUtils.insert(0, new int[0], null));
        show(ArrayUtils.insert(42, (int[]) null, null));
        show(ArrayUtils.insert(42, (short[]) null, null));
    }
}
```

## 逐行核对返回值

```text
[[]]
[null]
[null]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ArrayUtilsInsertTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsInsertTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [拼接两个数组（ArrayUtils.addAll）](/zh/blog/java-api-arrayutils-addall/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
将这些调用放到真正读写该值的边界，连同预期返回值一起保留。升级依赖时用相同输入再跑一次，就能定位是哪一步改变了行为。

## 思考
把 `ArrayUtils.insert` 用在自己的数据里，哪一种输入必须与 `[]` 对应的情况分开处理？
