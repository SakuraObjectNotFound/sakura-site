---
title: "查找任意一个候选字符或文本（CharSetUtils.containsAny）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.containsAny(\"\") 得到 false，CharSetUtils.containsAny(\"hello\", \"el\") 得到 true。"
pubDate: 2026-07-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharSetUtils.containsAny("")` 得到 `false`，而 `CharSetUtils.containsAny("hello", "el")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharSetUtils.containsAny
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharSetUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharSetUtils.containsAny(""));
        show(CharSetUtils.containsAny("hello", "el"));
        show(CharSetUtils.containsAny("hello", "a-e"));
        show(CharSetUtils.containsAny("x"));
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

最后一行是本站追加的对照。原调用 `CharSetUtils.containsAny("")` 改为 `CharSetUtils.containsAny("x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [统计字符集合的命中数（CharSetUtils.count）](/zh/blog/java-api-charsetutils-count/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

把 `CharSetUtils.containsAny` 放进 `if`，`CharSetUtils.containsAny("hello", "el")` 会进入分支，`CharSetUtils.containsAny("", "el")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `CharSetUtils.containsAny` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
