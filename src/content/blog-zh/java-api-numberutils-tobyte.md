---
title: "读取单字节整数（NumberUtils.toByte）"
description: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，NumberUtils.toByte(\"\") 得到 0，NumberUtils.toByte(\"123\") 得到 123。"
pubDate: 2026-06-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.toByte("")` 得到 `0`，而 `NumberUtils.toByte("123")` 得到 `123`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.toByte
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
        show(NumberUtils.toByte(""));
        show(NumberUtils.toByte("123"));
        show(NumberUtils.toByte("", (byte) 5));
        show(NumberUtils.toByte("x"));
    }
}
```

## 逐行核对返回值

```text
[0]
[123]
[5]
[0]
```

最后一行是本站追加的对照。原调用 `NumberUtils.toByte("")` 改为 `NumberUtils.toByte("x")` 后，返回 `0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [识别可以直接解析的数字文本（NumberUtils.isParsable）](/zh/blog/java-api-numberutils-isparsable/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

给 `show` 加上类型输出后，`NumberUtils.toByte("123")` 传进来的是 `Byte` 值 `123`，`NumberUtils.toByte("é")` 传进来的是 `Byte` 值 `0`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `NumberUtils.toByte` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
