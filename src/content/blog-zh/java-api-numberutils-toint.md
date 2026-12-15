---
title: "从文本读取整数（NumberUtils.toInt）"
description: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.toInt(\"\") 得到 0，NumberUtils.toInt(\"\", 5) 得到 5。"
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.toInt("")` 得到 `0`，而 `NumberUtils.toInt("", 5)` 得到 `5`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.toInt
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.toInt(""));
        show(NumberUtils.toInt("", 5));
        show(NumberUtils.toInt("12345"));
        show(NumberUtils.toInt("x"));
    }
}
```

## 逐行核对返回值

```text
[0]
[5]
[12345]
[0]
```

最后一行是本站追加的对照。原调用 `NumberUtils.toInt("")` 改为 `NumberUtils.toInt("x")` 后，返回 `0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [推断数值文本的合适类型（NumberUtils.createNumber）](/zh/blog/java-api-numberutils-createnumber/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

给 `show` 加上类型输出后，`NumberUtils.toInt("")` 传进来的是 `Integer` 值 `0`，`NumberUtils.toInt("é", 5)` 传进来的是 `Integer` 值 `5`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `NumberUtils.toInt` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
