---
title: "解析长整数值（NumberUtils.createLong）"
description: "用 Apache Commons Lang 3.17.0 试一次，NumberUtils.createLong(\"12345\") 得到 12345，NumberUtils.createLong(\"+0xFFFFFFFF\") 得到 4294967295。两条样例，够不够戳破对方法名的第一印象？"
pubDate: 2026-04-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.createLong("12345")` 得到 `12345`，而 `NumberUtils.createLong("+0xFFFFFFFF")` 得到 `4294967295`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.createLong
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
        show(NumberUtils.createLong("12345"));
        show(NumberUtils.createLong("+0xFFFFFFFF"));
        show(NumberUtils.createLong("12346"));
    }
}
```

## 逐行核对返回值

```text
[12345]
[4294967295]
[12346]
```

最后一行是本站追加的对照。原调用 `NumberUtils.createLong("12345")` 改为 `NumberUtils.createLong("12346")` 后，返回 `12346`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [解析单精度小数（NumberUtils.toFloat）](/zh/blog/java-api-numberutils-tofloat/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`NumberUtils.createLong("12345")` 得到 `12345`。我又试了 `NumberUtils.createLong("")`，这次抛出了 `NumberFormatException`。如果调用方只在拿到返回值后才做校验，这个输入会直接跳过校验。可以用 `assertThrows` 单独保留这条用例。

## 思考

把 `NumberUtils.createLong` 用在自己的数据里，哪一种输入必须与 `12345` 对应的情况分开处理？
