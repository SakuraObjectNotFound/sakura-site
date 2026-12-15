---
title: "按分隔符反转字段顺序（StringUtils.reverseDelimited）"
description: "输入换了身衣服，认得出返回值吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.reverseDelimited(\"a b c\", '.') 得到 a b c，StringUtils.reverseDelimited(\"a.b.c\", '.') 得到 c.b.a。"
pubDate: 2026-02-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.reverseDelimited("a b c", '.')` 得到 `a b c`，而 `StringUtils.reverseDelimited("a.b.c", '.')` 得到 `c.b.a`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.reverseDelimited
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
        show(StringUtils.reverseDelimited("a b c", '.'));
        show(StringUtils.reverseDelimited("a.b.c", '.'));
        show(StringUtils.reverseDelimited("", '.'));
        show(StringUtils.reverseDelimited("a b cx", '.'));
    }
}
```

## 逐行核对返回值

```text
[a b c]
[c.b.a]
[]
[a b cx]
```

最后一行是本站追加的对照。原调用 `StringUtils.reverseDelimited("a b c", '.')` 改为 `StringUtils.reverseDelimited("a b cx", '.')` 后，返回 `a b cx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [保留头尾并缩短文本中段（StringUtils.abbreviateMiddle）](/zh/blog/java-api-stringutils-abbreviatemiddle/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

`StringUtils.reverseDelimited("", '.')` 返回 `""`，长度为 0。再看 `StringUtils.reverseDelimited(" ", '.')`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.reverseDelimited` 用在自己的数据里，哪一种输入必须与 `a b c` 对应的情况分开处理？
