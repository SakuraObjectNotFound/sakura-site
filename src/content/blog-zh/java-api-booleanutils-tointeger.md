---
title: "给布尔状态编码（BooleanUtils.toInteger）"
description: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toInteger(true) 得到 1，BooleanUtils.toInteger(false) 得到 0。"
pubDate: 2026-02-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.toInteger(true)` 得到 `1`，而 `BooleanUtils.toInteger(false)` 得到 `0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.toInteger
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
        show(BooleanUtils.toInteger(true));
        show(BooleanUtils.toInteger(false));
        show(BooleanUtils.toInteger(true, 6, 7));
        show(BooleanUtils.toInteger(true, 7, 7));
    }
}
```

## 逐行核对返回值

```text
[1]
[0]
[6]
[7]
```

最后一行是本站追加的对照。原调用 `BooleanUtils.toInteger(true, 6, 7)` 改为 `BooleanUtils.toInteger(true, 7, 7)` 后，返回 `7`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只匹配明确的真值（BooleanUtils.isTrue）](/zh/blog/java-api-booleanutils-istrue/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

只拿到结果 `6`，我分不出调用方传的是 `BooleanUtils.toInteger(true, 6, 7)` 里的参数，还是 `BooleanUtils.toInteger(true, 6, 0)` 里的参数。如果要追查输入在哪一步丢了差异，我会在调用 `BooleanUtils.toInteger` 前就把这两个样例分开。

## 思考

把 `BooleanUtils.toInteger` 用在自己的数据里，哪一种输入必须与 `1` 对应的情况分开处理？
