---
title: "按区间覆盖原文（StringUtils.overlay）"
description: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.overlay(\"\", \"zzzz\", 0, 0) 得到 zzzz，StringUtils.overlay(\"abcdef\", \"\", 4, 2) 得到 abef。"
pubDate: 2026-04-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.overlay("", "zzzz", 0, 0)` 得到 `zzzz`，而 `StringUtils.overlay("abcdef", "", 4, 2)` 得到 `abef`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.overlay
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
        show(StringUtils.overlay("", "zzzz", 0, 0));
        show(StringUtils.overlay("abcdef", "", 4, 2));
        show(StringUtils.overlay("abcdef", "zzzz", 4, 2));
        show(StringUtils.overlay("x", "zzzz", 0, 0));
    }
}
```

## 逐行核对返回值

```text
[zzzz]
[abef]
[abzzzzef]
[zzzzx]
```

最后一行是本站追加的对照。原调用 `StringUtils.overlay("", "zzzz", 0, 0)` 改为 `StringUtils.overlay("x", "zzzz", 0, 0)` 后，返回 `zzzzx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [反转文本的方向（StringUtils.reverse）](/zh/blog/java-api-stringutils-reverse/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`StringUtils.overlay("", "zzzz", 0, 0)` 返回 `"zzzz"`，长度为 4。再看 `StringUtils.overlay("", "", 0, 0)`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.overlay` 用在自己的数据里，哪一种输入必须与 `zzzz` 对应的情况分开处理？
