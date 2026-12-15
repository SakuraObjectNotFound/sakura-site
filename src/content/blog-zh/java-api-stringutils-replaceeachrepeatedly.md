---
title: "多轮应用成组替换规则（StringUtils.replaceEachRepeatedly）"
description: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceEachRepeatedly(\"aba\", null, null) 得到 aba，StringUtils.replaceEachRepeatedly(\"aba\", new String[]{\"a\"}, new String[]{\"\"}) 得到 b。"
pubDate: 2026-10-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.replaceEachRepeatedly("aba", null, null)` 得到 `aba`，而 `StringUtils.replaceEachRepeatedly("aba", new String[]{"a"}, new String[]{""})` 得到 `b`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.replaceEachRepeatedly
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
        show(StringUtils.replaceEachRepeatedly("aba", null, null));
        show(StringUtils.replaceEachRepeatedly("aba", new String[]{"a"}, new String[]{""}));
        show(StringUtils.replaceEachRepeatedly("blllaan", new String[]{"llaan"}, new String[]{"laan"}));
        show(StringUtils.replaceEachRepeatedly("abaa", null, null));
    }
}
```

## 逐行核对返回值

```text
[aba]
[b]
[blaan]
[abaa]
```

最后一行是本站追加的对照。原调用 `StringUtils.replaceEachRepeatedly("aba", null, null)` 改为 `StringUtils.replaceEachRepeatedly("abaa", null, null)` 后，返回 `abaa`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [取最后一个分隔符之后的文本（StringUtils.substringAfterLast）](/zh/blog/java-api-stringutils-substringafterlast/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

我把 `StringUtils.replaceEachRepeatedly("aba", null, null)` 的结果 `"aba"` 和 `StringUtils.replaceEachRepeatedly("aba", new String[]{"a"}, new String[]{""})` 的结果 `"b"` 并排写下。两串文本从第 1 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `StringUtils.replaceEachRepeatedly` 用在自己的数据里，哪一种输入必须与 `aba` 对应的情况分开处理？
