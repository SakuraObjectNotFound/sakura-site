---
title: "为空白输入选择默认内容（StringUtils.defaultIfBlank）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.defaultIfBlank(\"\", \"NULL\") 得到 NULL，StringUtils.defaultIfBlank(\"abc\", \"NULL\") 得到 abc。"
pubDate: 2026-01-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.defaultIfBlank("", "NULL")` 得到 `NULL`，而 `StringUtils.defaultIfBlank("abc", "NULL")` 得到 `abc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.defaultIfBlank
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
        show(StringUtils.defaultIfBlank("", "NULL"));
        show(StringUtils.defaultIfBlank("abc", "NULL"));
        show(StringUtils.defaultIfBlank("", (String) null));
        show(StringUtils.defaultIfBlank("x", "NULL"));
    }
}
```

## 逐行核对返回值

```text
[NULL]
[abc]
[null]
[x]
```

最后一行是本站追加的对照。原调用 `StringUtils.defaultIfBlank("", "NULL")` 改为 `StringUtils.defaultIfBlank("x", "NULL")` 后，返回 `x`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [去除全部正则匹配（StringUtils.removeAll）](/zh/blog/java-api-stringutils-removeall/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`StringUtils.defaultIfBlank("", "NULL")` 返回 `"NULL"`，长度为 4。再看 `StringUtils.defaultIfBlank("", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.defaultIfBlank` 用在自己的数据里，哪一种输入必须与 `NULL` 对应的情况分开处理？
