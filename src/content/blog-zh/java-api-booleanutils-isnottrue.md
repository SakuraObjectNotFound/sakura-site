---
title: "区分真值与未给出的布尔值（BooleanUtils.isNotTrue）"
description: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.isNotTrue(null) 得到 true，BooleanUtils.isNotTrue(Boolean.TRUE) 得到 false。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.isNotTrue(null)` 得到 `true`，而 `BooleanUtils.isNotTrue(Boolean.TRUE)` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.isNotTrue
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
        show(BooleanUtils.isNotTrue(null));
        show(BooleanUtils.isNotTrue(Boolean.TRUE));
        show(BooleanUtils.isNotTrue(Boolean.FALSE));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[true]
```

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [区分假值和未给出的布尔值（BooleanUtils.isNotFalse）](/zh/blog/java-api-booleanutils-isnotfalse/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

把 `BooleanUtils.isNotTrue` 放进 `if`，`BooleanUtils.isNotTrue(Boolean.FALSE)` 会进入分支，`BooleanUtils.isNotTrue(Boolean.TRUE)` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `BooleanUtils.isNotTrue` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
