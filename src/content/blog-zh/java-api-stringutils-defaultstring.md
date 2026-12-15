---
title: "为空文本引用提供默认值（StringUtils.defaultString）"
description: "看到 null 就绕道？工具类倒可以先试两次。用 Apache Commons Lang 3.17.0 试一次，StringUtils.defaultString(\"abc\") 得到 abc，StringUtils.defaultString(null, \"NULL\") 得到 NULL。"
pubDate: 2026-01-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.defaultString("abc")` 得到 `abc`，而 `StringUtils.defaultString(null, "NULL")` 得到 `NULL`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.defaultString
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
        show(StringUtils.defaultString("abc"));
        show(StringUtils.defaultString(null, "NULL"));
        show(StringUtils.defaultString(""));
        show(StringUtils.defaultString("abca"));
    }
}
```

## 逐行核对返回值

```text
[abc]
[NULL]
[]
[abca]
```

最后一行是本站追加的对照。原调用 `StringUtils.defaultString("abc")` 改为 `StringUtils.defaultString("abca")` 后，返回 `abca`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [识别只含空白的输入（StringUtils.isBlank）](/zh/blog/java-api-stringutils-isblank/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`StringUtils.defaultString("")` 返回 `""`，长度为 0。再看 `StringUtils.defaultString(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.defaultString` 用在自己的数据里，哪一种输入必须与 `abc` 对应的情况分开处理？
