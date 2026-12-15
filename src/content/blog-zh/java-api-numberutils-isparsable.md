---
title: "识别可以直接解析的数字文本（NumberUtils.isParsable）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.isParsable(\"\") 得到 false，NumberUtils.isParsable(\"64\") 得到 true。"
pubDate: 2026-06-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.isParsable("")` 得到 `false`，而 `NumberUtils.isParsable("64")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.isParsable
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
        show(NumberUtils.isParsable(""));
        show(NumberUtils.isParsable("64"));
        show(NumberUtils.isParsable("-.236"));
        show(NumberUtils.isParsable("x"));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[false]
```

最后一行是本站追加的对照。原调用 `NumberUtils.isParsable("")` 改为 `NumberUtils.isParsable("x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [解析短整数（NumberUtils.toShort）](/zh/blog/java-api-numberutils-toshort/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

把 `NumberUtils.isParsable` 放进 `if`，`NumberUtils.isParsable("0")` 会进入分支，`NumberUtils.isParsable("")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `NumberUtils.isParsable` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
