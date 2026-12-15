---
title: "选出一组数的最小值（NumberUtils.min）"
description: "这道题允许开卷，答案就在调用旁边。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.min(5) 得到 5，NumberUtils.min(5.12) 得到 5.12。"
pubDate: 2026-05-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.min(5)` 得到 `5`，而 `NumberUtils.min(5.12)` 得到 `5.12`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.min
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
        show(NumberUtils.min(5));
        show(NumberUtils.min(5.12));
        show(NumberUtils.min(5.9f));
        show(NumberUtils.min(6));
    }
}
```

## 逐行核对返回值

```text
[5]
[5.12]
[5.9]
[6]
```

最后一行是本站追加的对照。原调用 `NumberUtils.min(5)` 改为 `NumberUtils.min(6)` 后，返回 `6`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [读取浮点字段并观察默认值（NumberUtils.toDouble）](/zh/blog/java-api-numberutils-todouble/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

给 `show` 加上类型输出后，`NumberUtils.min(5)` 传进来的是 `Integer` 值 `5`，`NumberUtils.min(0)` 传进来的是 `Integer` 值 `0`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `NumberUtils.min` 用在自己的数据里，哪一种输入必须与 `5` 对应的情况分开处理？
