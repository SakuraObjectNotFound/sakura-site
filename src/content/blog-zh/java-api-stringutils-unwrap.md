---
title: "去掉成对的包裹标记（StringUtils.unwrap）"
description: "看一眼输入，先别偷看答案。用 Apache Commons Lang 3.17.0 试一次，StringUtils.unwrap(\"a\", \"a\") 得到 a，StringUtils.unwrap(\"#A\", '#') 得到 #A。"
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.unwrap("a", "a")` 得到 `a`，而 `StringUtils.unwrap("#A", '#')` 得到 `#A`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.unwrap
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
        show(StringUtils.unwrap("a", "a"));
        show(StringUtils.unwrap("#A", '#'));
        show(StringUtils.unwrap("abc", ""));
        show(StringUtils.unwrap("ax", "a"));
    }
}
```

## 逐行核对返回值

```text
[a]
[#A]
[abc]
[ax]
```

最后一行是本站追加的对照。原调用 `StringUtils.unwrap("a", "a")` 改为 `StringUtils.unwrap("ax", "a")` 后，返回 `ax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [剥离两端指定字符（StringUtils.strip）](/zh/blog/java-api-stringutils-strip/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`StringUtils.unwrap("a", "a")` 返回 `"a"`，长度为 1。再看 `StringUtils.unwrap("", "a")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.unwrap` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
