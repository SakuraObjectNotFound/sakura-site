---
title: "提取公共前缀（StringUtils.getCommonPrefix）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.getCommonPrefix(\"abc\") 得到 abc，StringUtils.getCommonPrefix(\"abc\", \"a\") 得到 a。给这位工具类同事做个两分钟面试。"
pubDate: 2026-10-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.getCommonPrefix("abc")` 得到 `abc`，而 `StringUtils.getCommonPrefix("abc", "a")` 得到 `a`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.getCommonPrefix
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
        show(StringUtils.getCommonPrefix("abc"));
        show(StringUtils.getCommonPrefix("abc", "a"));
        show(StringUtils.getCommonPrefix("ab", "abxyz"));
        show(StringUtils.getCommonPrefix("abca"));
    }
}
```

## 逐行核对返回值

```text
[abc]
[a]
[ab]
[abca]
```

最后一行是本站追加的对照。原调用 `StringUtils.getCommonPrefix("abc")` 改为 `StringUtils.getCommonPrefix("abca")` 后，返回 `abca`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [为字段补齐右边（StringUtils.rightPad）](/zh/blog/java-api-stringutils-rightpad/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`StringUtils.getCommonPrefix("abc", "a")` 返回 `"a"`，长度为 1。再看 `StringUtils.getCommonPrefix("", "a")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.getCommonPrefix` 用在自己的数据里，哪一种输入必须与 `abc` 对应的情况分开处理？
