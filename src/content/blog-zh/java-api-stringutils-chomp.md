---
title: "去掉结尾的一个换行序列（StringUtils.chomp）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.chomp(\"foobar\", \"\") 得到 foobar，StringUtils.chomp(\"foo \", \"foo\") 得到 \"foo \"。别把那对空引号当成排版失误。"
pubDate: 2026-01-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.chomp("foobar", "")` 得到 `foobar`，而 `StringUtils.chomp("foo ", "foo")` 得到 `"foo "`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.chomp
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
        show(StringUtils.chomp("foobar", ""));
        show(StringUtils.chomp("foo ", "foo"));
        show(StringUtils.chomp(" foo", "foo"));
        show(StringUtils.chomp("foobarx", ""));
    }
}
```

## 逐行核对返回值

```text
[foobar]
[foo ]
[ ]
[foobarx]
```

最后一行是本站追加的对照。原调用 `StringUtils.chomp("foobar", "")` 改为 `StringUtils.chomp("foobarx", "")` 后，返回 `foobarx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [要求每个字段都有长度（StringUtils.isNoneEmpty）](/zh/blog/java-api-stringutils-isnoneempty/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`StringUtils.chomp("foo ", "foo")` 返回 `"foo "`，长度为 4。再看 `StringUtils.chomp(" ", "")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.chomp` 用在自己的数据里，哪一种输入必须与 `foobar` 对应的情况分开处理？
