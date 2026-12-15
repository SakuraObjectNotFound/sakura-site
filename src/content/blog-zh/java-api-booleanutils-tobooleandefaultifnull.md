---
title: "给可空开关设置默认值（BooleanUtils.toBooleanDefaultIfNull）"
description: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toBooleanDefaultIfNull(null, true) 得到 true，BooleanUtils.toBooleanDefaultIfNull(null, false) 得到 false。"
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.toBooleanDefaultIfNull(null, true)` 得到 `true`，而 `BooleanUtils.toBooleanDefaultIfNull(null, false)` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.toBooleanDefaultIfNull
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
        show(BooleanUtils.toBooleanDefaultIfNull(null, true));
        show(BooleanUtils.toBooleanDefaultIfNull(null, false));
        show(BooleanUtils.toBooleanDefaultIfNull(Boolean.FALSE, false));
        show(BooleanUtils.toBooleanDefaultIfNull(Boolean.FALSE, true));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[false]
[false]
```

最后一行是本站追加的对照。原调用 `BooleanUtils.toBooleanDefaultIfNull(Boolean.FALSE, false)` 改为 `BooleanUtils.toBooleanDefaultIfNull(Boolean.FALSE, true)` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [输出开关协议文本（BooleanUtils.toStringOnOff）](/zh/blog/java-api-booleanutils-tostringonoff/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

把 `BooleanUtils.toBooleanDefaultIfNull` 放进 `if`，`BooleanUtils.toBooleanDefaultIfNull(null, true)` 会进入分支，`BooleanUtils.toBooleanDefaultIfNull(null, false)` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `BooleanUtils.toBooleanDefaultIfNull` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
