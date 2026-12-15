---
title: "解析带进制前缀的整数（NumberUtils.createInteger）"
description: "先遮住等号右边，考考肌肉记忆。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.createInteger(\"+0xF\") 得到 15，NumberUtils.createInteger(\"12345\") 得到 12345。"
pubDate: 2026-01-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.createInteger("+0xF")` 得到 `15`，而 `NumberUtils.createInteger("12345")` 得到 `12345`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.createInteger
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
        show(NumberUtils.createInteger("+0xF"));
        show(NumberUtils.createInteger("12345"));
    }
}
```

## 逐行核对返回值

```text
[15]
[12345]
```

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`NumberUtils.createInteger("+0xF")` 得到 `15`。我又试了 `NumberUtils.createInteger("x")`，这次抛出了 `NumberFormatException`。如果调用方只在拿到返回值后才做校验，这个输入会直接跳过校验。可以用 `assertThrows` 单独保留这条用例。

## 思考

把 `NumberUtils.createInteger` 用在自己的数据里，哪一种输入必须与 `15` 对应的情况分开处理？
