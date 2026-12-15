---
title: "查找出现最频繁的值（ObjectUtils.mode）"
description: "代码评审现场，哪一行更值得留作回归测试？用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.mode(\"foo\", \"bar\", \"baz\", \"foo\") 得到 foo，ObjectUtils.mode(\"foo\", \"bar\", \"baz\", Integer.valueOf(9), Integer.valueOf(10), Integer.valueOf(9)) 得到 9。"
pubDate: 2026-11-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ObjectUtils.mode("foo", "bar", "baz", "foo")` 得到 `foo`，而 `ObjectUtils.mode("foo", "bar", "baz", Integer.valueOf(9), Integer.valueOf(10), Integer.valueOf(9))` 得到 `9`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ObjectUtils.mode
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
        show(ObjectUtils.mode("foo", "bar", "baz", "foo"));
        show(ObjectUtils.mode("foo", "bar", "baz", Integer.valueOf(9), Integer.valueOf(10), Integer.valueOf(9)));
        show(ObjectUtils.mode("foo", "bar", "baz"));
        show(ObjectUtils.mode("foox", "bar", "baz", "foo"));
    }
}
```

## 逐行核对返回值

```text
[foo]
[9]
[null]
[null]
```

最后一行是本站追加的对照。原调用 `ObjectUtils.mode("foo", "bar", "baz", "foo")` 改为 `ObjectUtils.mode("foox", "bar", "baz", "foo")` 后，返回 `null`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [检查是否存在内容（ObjectUtils.isNotEmpty）](/zh/blog/java-api-objectutils-isnotempty/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

我会为 `ObjectUtils.mode("foo", "bar", "baz", "foo")` 和 `ObjectUtils.mode("", "bar", "baz", "foo")` 分别保留断言。前者返回 `"foo"`，后者返回 `null`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `ObjectUtils.mode` 究竟返回了什么。

## 思考

把 `ObjectUtils.mode` 用在自己的数据里，哪一种输入必须与 `foo` 对应的情况分开处理？
