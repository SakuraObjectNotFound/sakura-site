---
title: "返回首个不一致位置（StringUtils.indexOfDifference）"
description: "这组调用有位特殊嘉宾，名字就叫 null。用 Apache Commons Lang 3.17.0 试一次，StringUtils.indexOfDifference(\"abc\") 得到 -1，StringUtils.indexOfDifference(\"\", null) 得到 0。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.indexOfDifference("abc")` 得到 `-1`，而 `StringUtils.indexOfDifference("", null)` 得到 `0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.indexOfDifference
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
        show(StringUtils.indexOfDifference("abc"));
        show(StringUtils.indexOfDifference("", null));
        show(StringUtils.indexOfDifference("abc", "a"));
        show(StringUtils.indexOfDifference("abca"));
    }
}
```

## 逐行核对返回值

```text
[-1]
[0]
[1]
[-1]
```

最后一行是本站追加的对照。原调用 `StringUtils.indexOfDifference("abc")` 改为 `StringUtils.indexOfDifference("abca")` 后，返回 `-1`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [清理后将空结果归为空引用（StringUtils.stripToNull）](/zh/blog/java-api-stringutils-striptonull/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

给 `show` 加上类型输出后，`StringUtils.indexOfDifference("", null)` 传进来的是 `Integer` 值 `0`，`StringUtils.indexOfDifference("")` 传进来的是 `Integer` 值 `-1`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `StringUtils.indexOfDifference` 用在自己的数据里，哪一种输入必须与 `-1` 对应的情况分开处理？
