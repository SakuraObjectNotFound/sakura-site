---
title: "包裹文本或按宽度换行（StringUtils.wrap）"
description: "两个调用放到一起，比背签名管用。用 Apache Commons Lang 3.17.0 试一次，StringUtils.wrap(\"ab\", \"x\") 得到 xabx，StringUtils.wrap(\"ab\", \"'\") 得到 'ab'。"
pubDate: 2026-06-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.wrap("ab", "x")` 得到 `xabx`，而 `StringUtils.wrap("ab", "'")` 得到 `'ab'`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.wrap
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
        show(StringUtils.wrap("ab", "x"));
        show(StringUtils.wrap("ab", "'"));
        show(StringUtils.wrap("ab", null));
        show(StringUtils.wrap("aba", "x"));
    }
}
```

## 逐行核对返回值

```text
[xabx]
['ab']
[ab]
[xabax]
```

最后一行是本站追加的对照。原调用 `StringUtils.wrap("ab", "x")` 改为 `StringUtils.wrap("aba", "x")` 后，返回 `xabax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [为空字符串选择备用值（StringUtils.defaultIfEmpty）](/zh/blog/java-api-stringutils-defaultifempty/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`StringUtils.wrap("ab", "x")` 返回 `"xabx"`，长度为 4。再看 `StringUtils.wrap("", "x")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.wrap` 用在自己的数据里，哪一种输入必须与 `xabx` 对应的情况分开处理？
