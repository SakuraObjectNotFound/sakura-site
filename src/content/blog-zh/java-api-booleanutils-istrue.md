---
title: "只匹配明确的真值（BooleanUtils.isTrue）"
description: "用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.isTrue(null) 得到 false，BooleanUtils.isTrue(Boolean.TRUE) 得到 true。有个 null 混在队伍里，猜猜它站在哪一头。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.isTrue(null)` 得到 `false`，而 `BooleanUtils.isTrue(Boolean.TRUE)` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.isTrue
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
        show(BooleanUtils.isTrue(null));
        show(BooleanUtils.isTrue(Boolean.TRUE));
        show(BooleanUtils.isTrue(Boolean.FALSE));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
```

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只匹配明确的假值（BooleanUtils.isFalse）](/zh/blog/java-api-booleanutils-isfalse/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

把 `BooleanUtils.isTrue` 放进 `if`，`BooleanUtils.isTrue(Boolean.TRUE)` 会进入分支，`BooleanUtils.isTrue(Boolean.FALSE)` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `BooleanUtils.isTrue` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
