---
title: "区分假值和未给出的布尔值（BooleanUtils.isNotFalse）"
description: "用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.isNotFalse(null) 得到 true，BooleanUtils.isNotFalse(Boolean.FALSE) 得到 false。看到 null 就绕道？工具类倒可以先试两次。"
pubDate: 2026-11-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.isNotFalse(null)` 得到 `true`，而 `BooleanUtils.isNotFalse(Boolean.FALSE)` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.isNotFalse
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
        show(BooleanUtils.isNotFalse(null));
        show(BooleanUtils.isNotFalse(Boolean.FALSE));
        show(BooleanUtils.isNotFalse(Boolean.TRUE));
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
- [将值转为文本（BooleanUtils.toString）](/zh/blog/java-api-booleanutils-tostring/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

把 `BooleanUtils.isNotFalse` 放进 `if`，`BooleanUtils.isNotFalse(Boolean.TRUE)` 会进入分支，`BooleanUtils.isNotFalse(Boolean.FALSE)` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `BooleanUtils.isNotFalse` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
