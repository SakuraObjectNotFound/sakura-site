---
title: "保留头尾并缩短文本中段（StringUtils.abbreviateMiddle）"
description: "给旧代码留张合影，升级后照着认人。用 Apache Commons Lang 3.17.0 试一次，StringUtils.abbreviateMiddle(\"a\", \".\", 1) 得到 a，StringUtils.abbreviateMiddle(\"abc\", \".\", 3) 得到 abc。"
pubDate: 2026-02-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.abbreviateMiddle("a", ".", 1)` 得到 `a`，而 `StringUtils.abbreviateMiddle("abc", ".", 3)` 得到 `abc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.abbreviateMiddle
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
        show(StringUtils.abbreviateMiddle("a", ".", 1));
        show(StringUtils.abbreviateMiddle("abc", ".", 3));
        show(StringUtils.abbreviateMiddle("abcd", ".", 3));
        show(StringUtils.abbreviateMiddle("ax", ".", 1));
    }
}
```

## 逐行核对返回值

```text
[a]
[abc]
[a.d]
[ax]
```

最后一行是本站追加的对照。原调用 `StringUtils.abbreviateMiddle("a", ".", 1)` 改为 `StringUtils.abbreviateMiddle("ax", ".", 1)` 后，返回 `ax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只替换第一处字面匹配（StringUtils.replaceOnce）](/zh/blog/java-api-stringutils-replaceonce/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

我把 `StringUtils.abbreviateMiddle("abc", ".", 3)` 的结果 `"abc"` 和 `StringUtils.abbreviateMiddle("abcd", ".", 3)` 的结果 `"a.d"` 并排写下。两串文本从第 2 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `StringUtils.abbreviateMiddle` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
