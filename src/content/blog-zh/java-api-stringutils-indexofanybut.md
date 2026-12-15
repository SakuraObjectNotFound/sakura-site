---
title: "定位首个超出字符集的位置（StringUtils.indexOfAnyBut）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.indexOfAnyBut(\"\") 得到 -1，StringUtils.indexOfAnyBut(\"ab\", \"z\") 得到 0。"
pubDate: 2026-03-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.indexOfAnyBut("")` 得到 `-1`，而 `StringUtils.indexOfAnyBut("ab", "z")` 得到 `0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.indexOfAnyBut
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
        show(StringUtils.indexOfAnyBut(""));
        show(StringUtils.indexOfAnyBut("ab", "z"));
        show(StringUtils.indexOfAnyBut("", (String) null));
        show(StringUtils.indexOfAnyBut("x"));
    }
}
```

## 逐行核对返回值

```text
[-1]
[0]
[-1]
[-1]
```

最后一行是本站追加的对照。原调用 `StringUtils.indexOfAnyBut("")` 改为 `StringUtils.indexOfAnyBut("x")` 后，返回 `-1`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [找出至少一项空白的表单（StringUtils.isAnyBlank）](/zh/blog/java-api-stringutils-isanyblank/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

给 `show` 加上类型输出后，`StringUtils.indexOfAnyBut("ab", "z")` 传进来的是 `Integer` 值 `0`，`StringUtils.indexOfAnyBut("", "z")` 传进来的是 `Integer` 值 `-1`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `StringUtils.indexOfAnyBut` 用在自己的数据里，哪一种输入必须与 `-1` 对应的情况分开处理？
