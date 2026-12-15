---
title: "从可排序输入取中间值（ObjectUtils.median）"
description: "方法只点一次名，参数轮流上场。用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.median(\"foo\") 得到 foo，ObjectUtils.median(\"foo\", \"bar\") 得到 bar。"
pubDate: 2026-01-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ObjectUtils.median("foo")` 得到 `foo`，而 `ObjectUtils.median("foo", "bar")` 得到 `bar`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ObjectUtils.median
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ObjectUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ObjectUtils.median("foo"));
        show(ObjectUtils.median("foo", "bar"));
        show(ObjectUtils.median("foo", "bar", "baz"));
        show(ObjectUtils.median("foox"));
    }
}
```

## 逐行核对返回值

```text
[foo]
[bar]
[baz]
[foox]
```

最后一行是本站追加的对照。原调用 `ObjectUtils.median("foo")` 改为 `ObjectUtils.median("foox")` 后，返回 `foox`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`ObjectUtils.median("foo", "bar")` 返回 `"bar"`，长度为 3。再看 `ObjectUtils.median("", "bar")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `ObjectUtils.median` 用在自己的数据里，哪一种输入必须与 `foo` 对应的情况分开处理？
