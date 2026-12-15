---
title: "解读布尔输入（BooleanUtils.toBoolean）"
description: "两条样例，够不够戳破对方法名的第一印象？用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toBoolean(0) 得到 false，BooleanUtils.toBoolean(1) 得到 true。"
pubDate: 2026-05-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.toBoolean(0)` 得到 `false`，而 `BooleanUtils.toBoolean(1)` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.toBoolean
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
        show(BooleanUtils.toBoolean(0));
        show(BooleanUtils.toBoolean(1));
        show(BooleanUtils.toBoolean("YEs"));
        show(BooleanUtils.toBoolean(2));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[true]
```

最后一行是本站追加的对照。原调用 `BooleanUtils.toBoolean(1)` 改为 `BooleanUtils.toBoolean(2)` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [给可空开关设置默认值（BooleanUtils.toBooleanDefaultIfNull）](/zh/blog/java-api-booleanutils-tobooleandefaultifnull/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

把 `BooleanUtils.toBoolean` 放进 `if`，`BooleanUtils.toBoolean(3)` 会进入分支，`BooleanUtils.toBoolean(0)` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `BooleanUtils.toBoolean` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
