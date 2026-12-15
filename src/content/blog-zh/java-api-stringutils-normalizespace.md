---
title: "折叠文本中重复的空白（StringUtils.normalizeSpace）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.normalizeSpace(\"  a  \") 得到 a，StringUtils.normalizeSpace(\"  a  b   c  \") 得到 a b c。这两个调用看着像双胞胎，返回值也像吗？"
pubDate: 2026-01-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.normalizeSpace("  a  ")` 得到 `a`，而 `StringUtils.normalizeSpace("  a  b   c  ")` 得到 `a b c`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.normalizeSpace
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
        show(StringUtils.normalizeSpace("  a  "));
        show(StringUtils.normalizeSpace("  a  b   c  "));
        show(StringUtils.normalizeSpace(""));
        show(StringUtils.normalizeSpace("  a  x"));
    }
}
```

## 逐行核对返回值

```text
[a]
[a b c]
[]
[a x]
```

最后一行是本站追加的对照。原调用 `StringUtils.normalizeSpace("  a  ")` 改为 `StringUtils.normalizeSpace("  a  x")` 后，返回 `a x`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [去掉结尾的一个换行序列（StringUtils.chomp）](/zh/blog/java-api-stringutils-chomp/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`StringUtils.normalizeSpace("  a  ")` 返回 `"a"`，长度为 1。再看 `StringUtils.normalizeSpace(" ")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.normalizeSpace` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
