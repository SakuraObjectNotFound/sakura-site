---
title: "截取指定区间的文本（StringUtils.substring）"
description: "输入换了身衣服，认得出返回值吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.substring(\"abc\", 2) 得到 c，StringUtils.substring(\"abc\", 0) 得到 abc。"
pubDate: 2026-07-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.substring("abc", 2)` 得到 `c`，而 `StringUtils.substring("abc", 0)` 得到 `abc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.substring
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
        show(StringUtils.substring("abc", 2));
        show(StringUtils.substring("abc", 0));
        show(StringUtils.substring("abc", 1));
        show(StringUtils.substring("abca", 2));
    }
}
```

## 逐行核对返回值

```text
[c]
[abc]
[bc]
[ca]
```

最后一行是本站追加的对照。原调用 `StringUtils.substring("abc", 2)` 改为 `StringUtils.substring("abca", 2)` 后，返回 `ca`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [限定输入允许出现的字符（StringUtils.containsOnly）](/zh/blog/java-api-stringutils-containsonly/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

`StringUtils.substring("abc", 2)` 返回 `"c"`，长度为 1。再看 `StringUtils.substring("ab", 2)`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.substring` 用在自己的数据里，哪一种输入必须与 `c` 对应的情况分开处理？
