---
title: "映射或删除指定字符（StringUtils.replaceChars）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceChars(\"abc\", \"\", \"\") 得到 abc，StringUtils.replaceChars(\"abc\", \"b\", \"\") 得到 ac。"
pubDate: 2026-11-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.replaceChars("abc", "", "")` 得到 `abc`，而 `StringUtils.replaceChars("abc", "b", "")` 得到 `ac`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.replaceChars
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
        show(StringUtils.replaceChars("abc", "", ""));
        show(StringUtils.replaceChars("abc", "b", ""));
        show(StringUtils.replaceChars("abc", "b", "x"));
        show(StringUtils.replaceChars("abca", "", ""));
    }
}
```

## 逐行核对返回值

```text
[abc]
[ac]
[axc]
[abca]
```

最后一行是本站追加的对照。原调用 `StringUtils.replaceChars("abc", "", "")` 改为 `StringUtils.replaceChars("abca", "", "")` 后，返回 `abca`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [从尾端定位子串（StringUtils.lastIndexOf）](/zh/blog/java-api-stringutils-lastindexof/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`StringUtils.replaceChars("abc", "", "")` 返回 `"abc"`，长度为 3。再看 `StringUtils.replaceChars("", "", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.replaceChars` 用在自己的数据里，哪一种输入必须与 `abc` 对应的情况分开处理？
