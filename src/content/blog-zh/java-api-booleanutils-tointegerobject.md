---
title: "保留空状态的整数映射（BooleanUtils.toIntegerObject）"
description: "用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toIntegerObject(true) 得到 1，BooleanUtils.toIntegerObject(false) 得到 0。再熟悉的工具方法，也值得出两道口算题。"
pubDate: 2026-07-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.toIntegerObject(true)` 得到 `1`，而 `BooleanUtils.toIntegerObject(false)` 得到 `0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.toIntegerObject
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
        show(BooleanUtils.toIntegerObject(true));
        show(BooleanUtils.toIntegerObject(false));
        show(BooleanUtils.toIntegerObject(null));
    }
}
```

## 逐行核对返回值

```text
[1]
[0]
[null]
```

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [把输入映射到可空布尔值（BooleanUtils.toBooleanObject）](/zh/blog/java-api-booleanutils-tobooleanobject/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我会为 `BooleanUtils.toIntegerObject(true)` 和 `BooleanUtils.toIntegerObject(null)` 分别保留断言。前者返回 `1`，后者返回 `null`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `BooleanUtils.toIntegerObject` 究竟返回了什么。

## 思考

把 `BooleanUtils.toIntegerObject` 用在自己的数据里，哪一种输入必须与 `1` 对应的情况分开处理？
