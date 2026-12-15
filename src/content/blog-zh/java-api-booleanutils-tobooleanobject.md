---
title: "把输入映射到可空布尔值（BooleanUtils.toBooleanObject）"
description: "两个调用放到一起，比背签名管用。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toBooleanObject(1) 得到 true，BooleanUtils.toBooleanObject(0) 得到 false。"
pubDate: 2026-06-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.toBooleanObject(1)` 得到 `true`，而 `BooleanUtils.toBooleanObject(0)` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.toBooleanObject
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.BooleanUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(BooleanUtils.toBooleanObject(1));
        show(BooleanUtils.toBooleanObject(0));
        show(BooleanUtils.toBooleanObject(""));
        show(BooleanUtils.toBooleanObject(2));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[null]
[true]
```

最后一行是本站追加的对照。原调用 `BooleanUtils.toBooleanObject(1)` 改为 `BooleanUtils.toBooleanObject(2)` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [解读布尔输入（BooleanUtils.toBoolean）](/zh/blog/java-api-booleanutils-toboolean/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

我会为 `BooleanUtils.toBooleanObject("")` 和 `BooleanUtils.toBooleanObject("0")` 分别保留断言。前者返回 `null`，后者返回 `false`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `BooleanUtils.toBooleanObject` 究竟返回了什么。

## 思考

把 `BooleanUtils.toBooleanObject` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
