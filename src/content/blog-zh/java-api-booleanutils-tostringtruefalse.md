---
title: "输出布尔协议文本（BooleanUtils.toStringTrueFalse）"
description: "方法只点一次名，参数轮流上场。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toStringTrueFalse(true) 得到 true，BooleanUtils.toStringTrueFalse(false) 得到 false。"
pubDate: 2026-03-31
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.toStringTrueFalse(true)` 得到 `true`，而 `BooleanUtils.toStringTrueFalse(false)` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.toStringTrueFalse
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
        show(BooleanUtils.toStringTrueFalse(true));
        show(BooleanUtils.toStringTrueFalse(false));
        show(BooleanUtils.toStringTrueFalse(null));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[null]
```

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [给布尔状态编码（BooleanUtils.toInteger）](/zh/blog/java-api-booleanutils-tointeger/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

我会为 `BooleanUtils.toStringTrueFalse(true)` 和 `BooleanUtils.toStringTrueFalse(null)` 分别保留断言。前者返回 `"true"`，后者返回 `null`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `BooleanUtils.toStringTrueFalse` 究竟返回了什么。

## 思考

把 `BooleanUtils.toStringTrueFalse` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
