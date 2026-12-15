---
title: "将数组元素转换为文本（ArrayUtils.toStringArray）"
description: "用 Apache Commons Lang 3.17.0 试一次，ArrayUtils.toStringArray(null) 得到 null，ArrayUtils.toStringArray(new Object[0]) 得到 []。这组调用有位特殊嘉宾，名字就叫 null。"
pubDate: 2026-05-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ArrayUtils.toStringArray(null)` 得到 `null`，而 `ArrayUtils.toStringArray(new Object[0])` 得到 `[]`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ArrayUtils.toStringArray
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

最后一行是本站追加的对照。原调用 `ArrayUtils.toStringArray(new Object[0], "")` 改为 `ArrayUtils.toStringArray(new Object[0], "x")` 后，返回 `[]`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ArrayUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [判断两个数组的运行时类型（ArrayUtils.isSameType）](/zh/blog/java-api-arrayutils-issametype/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

`ArrayUtils.toStringArray(new Object[0])` 得到 `[]`。我又试了 `ArrayUtils.toStringArray(new Object[1])`，这次抛出了 `NullPointerException`。如果调用方只在拿到返回值后才做校验，这个输入会直接跳过校验。可以用 `assertThrows` 单独保留这条用例。

## 思考

把 `ArrayUtils.toStringArray` 用在自己的数据里，哪一种输入必须与 `null` 对应的情况分开处理？
