---
title: "解析短整数（NumberUtils.toShort）"
description: "用 Apache Commons Lang 3.17.0 试一次，NumberUtils.toShort(\"\") 得到 0，NumberUtils.toShort(\"12345\") 得到 12345。引号里空空如也，测试倒是有了看头。"
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.toShort("")` 得到 `0`，而 `NumberUtils.toShort("12345")` 得到 `12345`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.toShort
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
        show(NumberUtils.toShort(""));
        show(NumberUtils.toShort("12345"));
        show(NumberUtils.toShort("", (short) 5));
        show(NumberUtils.toShort("x"));
    }
}
```

## 逐行核对返回值

```text
[0]
[12345]
[5]
[0]
```

最后一行是本站追加的对照。原调用 `NumberUtils.toShort("")` 改为 `NumberUtils.toShort("x")` 后，返回 `0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [选出一组数的最小值（NumberUtils.min）](/zh/blog/java-api-numberutils-min/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

给 `show` 加上类型输出后，`NumberUtils.toShort("12345")` 传进来的是 `Short` 值 `12345`，`NumberUtils.toShort("é")` 传进来的是 `Short` 值 `0`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `NumberUtils.toShort` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
