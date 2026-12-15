---
title: "确认空值与长度为零的边界（ObjectUtils.isEmpty）"
description: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.isEmpty(\"\") 得到 true，ObjectUtils.isEmpty(\"  \") 得到 false。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ObjectUtils.isEmpty("")` 得到 `true`，而 `ObjectUtils.isEmpty("  ")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ObjectUtils.isEmpty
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
        show(ObjectUtils.isEmpty(""));
        show(ObjectUtils.isEmpty("  "));
        show(ObjectUtils.isEmpty(new int[] {}));
        show(ObjectUtils.isEmpty("x"));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[true]
[false]
```

最后一行是本站追加的对照。原调用 `ObjectUtils.isEmpty("")` 改为 `ObjectUtils.isEmpty("x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [查找出现最频繁的值（ObjectUtils.mode）](/zh/blog/java-api-objectutils-mode/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

把 `ObjectUtils.isEmpty` 放进 `if`，`ObjectUtils.isEmpty("")` 会进入分支，`ObjectUtils.isEmpty(" ")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `ObjectUtils.isEmpty` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
