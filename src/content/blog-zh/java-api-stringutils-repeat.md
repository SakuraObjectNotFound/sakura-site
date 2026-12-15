---
title: "按固定次数重复内容（StringUtils.repeat）"
description: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，StringUtils.repeat(\"a\", 3) 得到 aaa，StringUtils.repeat('z', 3) 得到 zzz。"
pubDate: 2026-09-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.repeat("a", 3)` 得到 `aaa`，而 `StringUtils.repeat('z', 3)` 得到 `zzz`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.repeat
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
        show(StringUtils.repeat("a", 3));
        show(StringUtils.repeat('z', 3));
        show(StringUtils.repeat("ab", 3));
        show(StringUtils.repeat("ax", 3));
    }
}
```

## 逐行核对返回值

```text
[aaa]
[zzz]
[ababab]
[axaxax]
```

最后一行是本站追加的对照。原调用 `StringUtils.repeat("a", 3)` 改为 `StringUtils.repeat("ax", 3)` 后，返回 `axaxax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [忽略大小写替换字面内容（StringUtils.replaceIgnoreCase）](/zh/blog/java-api-stringutils-replaceignorecase/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

我把 `StringUtils.repeat("a", 3)` 的结果 `"aaa"` 和 `StringUtils.repeat("ab", 3)` 的结果 `"ababab"` 并排写下。两串文本从第 2 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `StringUtils.repeat` 用在自己的数据里，哪一种输入必须与 `aaa` 对应的情况分开处理？
