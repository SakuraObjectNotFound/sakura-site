---
title: "限宽显示长文本（StringUtils.abbreviate）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.abbreviate(\"short\", 10) 得到 short，StringUtils.abbreviate(\"abcdefg\", 8) 得到 abcdefg。给旧代码留张合影，升级后照着认人。"
pubDate: 2026-07-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.abbreviate("short", 10)` 得到 `short`，而 `StringUtils.abbreviate("abcdefg", 8)` 得到 `abcdefg`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.abbreviate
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
        show(StringUtils.abbreviate("short", 10));
        show(StringUtils.abbreviate("abcdefg", 8));
        show(StringUtils.abbreviate("abcdefg", 4));
        show(StringUtils.abbreviate("shortx", 10));
    }
}
```

## 逐行核对返回值

```text
[short]
[abcdefg]
[a...]
[shortx]
```

最后一行是本站追加的对照。原调用 `StringUtils.abbreviate("short", 10)` 改为 `StringUtils.abbreviate("shortx", 10)` 后，返回 `shortx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [把显示文字改成小写（StringUtils.lowerCase）](/zh/blog/java-api-stringutils-lowercase/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我把 `StringUtils.abbreviate("short", 10)` 的结果 `"short"` 和 `StringUtils.abbreviate("shortx", 10)` 的结果 `"shortx"` 并排写下。两串文本从第 6 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `StringUtils.abbreviate` 用在自己的数据里，哪一种输入必须与 `short` 对应的情况分开处理？
