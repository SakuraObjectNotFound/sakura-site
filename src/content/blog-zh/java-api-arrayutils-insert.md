---
title: "按下标插入一段元素（ArrayUtils.insert）"
description: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，ArrayUtils.insert(0, new int[0], null) 得到 []，ArrayUtils.insert(42, (int[]) null, null) 得到 null。"
pubDate: 2026-03-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ArrayUtils.insert(0, new int[0], null)` 得到 `[]`，而 `ArrayUtils.insert(42, (int[]) null, null)` 得到 `null`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ArrayUtils.insert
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

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ArrayUtilsInsertTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsInsertTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [拼接两个数组（ArrayUtils.addAll）](/zh/blog/java-api-arrayutils-addall/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

我会为 `ArrayUtils.insert(0, new int[0], null)` 和 `ArrayUtils.insert(0, (int[]) null, null)` 分别保留断言。前者返回 `[]`，后者返回 `null`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `ArrayUtils.insert` 究竟返回了什么。

## 思考

把 `ArrayUtils.insert` 用在自己的数据里，哪一种输入必须与 `[]` 对应的情况分开处理？
