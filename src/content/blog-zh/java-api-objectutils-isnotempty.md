---
title: "检查是否存在内容（ObjectUtils.isNotEmpty）"
description: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.isNotEmpty(\"\") 得到 false，ObjectUtils.isNotEmpty(\"ab\") 得到 true。"
pubDate: 2026-09-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ObjectUtils.isNotEmpty("")` 得到 `false`，而 `ObjectUtils.isNotEmpty("ab")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ObjectUtils.isNotEmpty
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ObjectUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ObjectUtils.isNotEmpty(""));
        show(ObjectUtils.isNotEmpty("ab"));
        show(ObjectUtils.isNotEmpty(new int[] {}));
        show(ObjectUtils.isNotEmpty("x"));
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

最后一行是本站追加的对照。原调用 `ObjectUtils.isNotEmpty("")` 改为 `ObjectUtils.isNotEmpty("x")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [检查运行时值是否为数组（ObjectUtils.isArray）](/zh/blog/java-api-objectutils-isarray/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

把 `ObjectUtils.isNotEmpty` 放进 `if`，`ObjectUtils.isNotEmpty(" ")` 会进入分支，`ObjectUtils.isNotEmpty("")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `ObjectUtils.isNotEmpty` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
