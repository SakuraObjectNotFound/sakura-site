---
title: "组合布尔位的异或结果（BooleanUtils.xor）"
description: "轮到 null 露面，先看看哪边接住了它。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.xor(new Boolean[] {null}) 得到 false，BooleanUtils.xor(new boolean[] { true }) 得到 true。"
pubDate: 2026-08-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.xor(new Boolean[] {null})` 得到 `false`，而 `BooleanUtils.xor(new boolean[] { true })` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.xor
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
        show(BooleanUtils.xor(new Boolean[] {null}));
        show(BooleanUtils.xor(new boolean[] { true }));
        show(BooleanUtils.xor(new Boolean[] { Boolean.FALSE }).booleanValue());
        show(BooleanUtils.xor(new boolean[] { false }));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
[false]
```

最后一行是本站追加的对照。原调用 `BooleanUtils.xor(new boolean[] { true })` 改为 `BooleanUtils.xor(new boolean[] { false })` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [导出 yes/no 文本（BooleanUtils.toStringYesNo）](/zh/blog/java-api-booleanutils-tostringyesno/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

把 `BooleanUtils.xor` 放进 `if`，`BooleanUtils.xor(new boolean[] { true })` 会进入分支，`BooleanUtils.xor(new boolean[] { false })` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `BooleanUtils.xor` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
