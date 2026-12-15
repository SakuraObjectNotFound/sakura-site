---
title: "只替换第一处字面匹配（StringUtils.replaceOnce）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceOnce(\"FOO\", \"\", \"any\") 得到 FOO，StringUtils.replaceOnce(\"foofoofoo\", \"foo\", \"\") 得到 foofoo。"
pubDate: 2026-02-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.replaceOnce("FOO", "", "any")` 得到 `FOO`，而 `StringUtils.replaceOnce("foofoofoo", "foo", "")` 得到 `foofoo`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.replaceOnce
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
        show(StringUtils.replaceOnce("FOO", "", "any"));
        show(StringUtils.replaceOnce("foofoofoo", "foo", ""));
        show(StringUtils.replaceOnce("", null, null));
        show(StringUtils.replaceOnce("FOOx", "", "any"));
    }
}
```

## 逐行核对返回值

```text
[FOO]
[foofoo]
[]
[FOOx]
```

最后一行是本站追加的对照。原调用 `StringUtils.replaceOnce("FOO", "", "any")` 改为 `StringUtils.replaceOnce("FOOx", "", "any")` 后，返回 `FOOx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [选择第一个有可见内容的字段（StringUtils.firstNonBlank）](/zh/blog/java-api-stringutils-firstnonblank/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

`StringUtils.replaceOnce("FOO", "", "any")` 返回 `"FOO"`，长度为 3。再看 `StringUtils.replaceOnce("", "", "any")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.replaceOnce` 用在自己的数据里，哪一种输入必须与 `FOO` 对应的情况分开处理？
