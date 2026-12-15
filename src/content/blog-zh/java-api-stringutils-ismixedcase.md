---
title: "识别混合大小写（StringUtils.isMixedCase）"
description: "给旧代码留张合影，升级后照着认人。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isMixedCase(\"/\") 得到 false，StringUtils.isMixedCase(\"aBc\") 得到 true。"
pubDate: 2026-09-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isMixedCase("/")` 得到 `false`，而 `StringUtils.isMixedCase("aBc")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isMixedCase
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.isMixedCase("/"));
        show(StringUtils.isMixedCase("aBc"));
        show(StringUtils.isMixedCase("aBc "));
        show(StringUtils.isMixedCase("/x"));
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

最后一行是本站追加的对照。原调用 `StringUtils.isMixedCase("/")` 改为 `StringUtils.isMixedCase("/x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [按固定次数重复内容（StringUtils.repeat）](/zh/blog/java-api-stringutils-repeat/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

把 `StringUtils.isMixedCase` 放进 `if`，`StringUtils.isMixedCase("aBc")` 会进入分支，`StringUtils.isMixedCase("a")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isMixedCase` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
