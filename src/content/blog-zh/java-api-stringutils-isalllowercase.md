---
title: "验证全小写字段（StringUtils.isAllLowerCase）"
description: "空值怎么处理？先让 null 在样例里走一趟。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAllLowerCase(null) 得到 false，StringUtils.isAllLowerCase(\"abc\") 得到 true。"
pubDate: 2026-09-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isAllLowerCase(null)` 得到 `false`，而 `StringUtils.isAllLowerCase("abc")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isAllLowerCase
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
        show(StringUtils.isAllLowerCase(null));
        show(StringUtils.isAllLowerCase("abc"));
        show(StringUtils.isAllLowerCase(StringUtils.EMPTY));
        show(StringUtils.isAllLowerCase("abca"));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
[true]
```

最后一行是本站追加的对照。原调用 `StringUtils.isAllLowerCase("abc")` 改为 `StringUtils.isAllLowerCase("abca")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [确认空值与长度为零的边界（StringUtils.isEmpty）](/zh/blog/java-api-stringutils-isempty/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

把 `StringUtils.isAllLowerCase` 放进 `if`，`StringUtils.isAllLowerCase("abc")` 会进入分支，`StringUtils.isAllLowerCase("a,b")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isAllLowerCase` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
