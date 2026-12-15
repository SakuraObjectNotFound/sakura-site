---
title: "读取浮点字段并观察默认值（NumberUtils.toDouble）"
description: "用 Apache Commons Lang 3.17.0 试一次，NumberUtils.toDouble(\"\") 得到 0.0，NumberUtils.toDouble(\"\", 5.1d) 得到 5.1。别把那对空引号当成排版失误。"
pubDate: 2026-04-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.toDouble("")` 得到 `0.0`，而 `NumberUtils.toDouble("", 5.1d)` 得到 `5.1`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.toDouble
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
        show(NumberUtils.toDouble(""));
        show(NumberUtils.toDouble("", 5.1d));
        show(NumberUtils.toDouble("1.2345"));
        show(NumberUtils.toDouble("x"));
    }
}
```

## 逐行核对返回值

```text
[0.0]
[5.1]
[1.2345]
[0.0]
```

最后一行是本站追加的对照。原调用 `NumberUtils.toDouble("")` 改为 `NumberUtils.toDouble("x")` 后，返回 `0.0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [解析长整数值（NumberUtils.createLong）](/zh/blog/java-api-numberutils-createlong/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

给 `show` 加上类型输出后，`NumberUtils.toDouble("")` 传进来的是 `Double` 值 `0.0`，`NumberUtils.toDouble("é", 5.1d)` 传进来的是 `Double` 值 `5.1`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `NumberUtils.toDouble` 用在自己的数据里，哪一种输入必须与 `0.0` 对应的情况分开处理？
