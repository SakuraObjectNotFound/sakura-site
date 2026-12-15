---
title: "只去除第一处正则匹配（StringUtils.removeFirst）"
description: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Lang 3.17.0 试一次，StringUtils.removeFirst(\"any\", \"\") 得到 any，StringUtils.removeFirst(\"abc\", \".?\") 得到 bc。"
pubDate: 2026-05-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.removeFirst("any", "")` 得到 `any`，而 `StringUtils.removeFirst("abc", ".?")` 得到 `bc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.removeFirst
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
        show(StringUtils.removeFirst("any", ""));
        show(StringUtils.removeFirst("abc", ".?"));
        show(StringUtils.removeFirst("ABCabc123", "[a-z]"));
        show(StringUtils.removeFirst("anyx", ""));
    }
}
```

## 逐行核对返回值

```text
[any]
[bc]
[ABCbc123]
[anyx]
```

最后一行是本站追加的对照。原调用 `StringUtils.removeFirst("any", "")` 改为 `StringUtils.removeFirst("anyx", "")` 后，返回 `anyx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [清理后将空值归为空字符串（StringUtils.stripToEmpty）](/zh/blog/java-api-stringutils-striptoempty/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

`StringUtils.removeFirst("any", "")` 返回 `"any"`，长度为 3。再看 `StringUtils.removeFirst("", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.removeFirst` 用在自己的数据里，哪一种输入必须与 `any` 对应的情况分开处理？
