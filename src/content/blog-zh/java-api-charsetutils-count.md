---
title: "统计字符集合的命中数（CharSetUtils.count）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.count(\"\") 得到 0，CharSetUtils.count(\"hello\", \"el\") 得到 3。"
pubDate: 2026-05-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharSetUtils.count("")` 得到 `0`，而 `CharSetUtils.count("hello", "el")` 得到 `3`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharSetUtils.count
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharSetUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharSetUtils.count(""));
        show(CharSetUtils.count("hello", "el"));
        show(CharSetUtils.count("hello", "a-z"));
        show(CharSetUtils.count("x"));
    }
}
```

## 逐行核对返回值

```text
[0]
[3]
[5]
[0]
```

最后一行是本站追加的对照。原调用 `CharSetUtils.count("")` 改为 `CharSetUtils.count("x")` 后，返回 `0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [删除集合内的字符（CharSetUtils.delete）](/zh/blog/java-api-charsetutils-delete/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

给 `show` 加上类型输出后，`CharSetUtils.count("hello", "el")` 传进来的是 `Integer` 值 `3`，`CharSetUtils.count("", "el")` 传进来的是 `Integer` 值 `0`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `CharSetUtils.count` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
