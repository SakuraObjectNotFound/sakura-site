---
title: "查出最靠后的候选子串（StringUtils.lastIndexOfAny）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.lastIndexOfAny(null) 得到 -1，StringUtils.lastIndexOfAny(\"\", new String[] {\"\"}) 得到 0。轮到 null 露面，先看看哪边接住了它。"
pubDate: 2026-10-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.lastIndexOfAny(null)` 得到 `-1`，而 `StringUtils.lastIndexOfAny("", new String[] {""})` 得到 `0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.lastIndexOfAny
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
        show(StringUtils.lastIndexOfAny(null));
        show(StringUtils.lastIndexOfAny("", new String[] {""}));
        show(StringUtils.lastIndexOfAny(null, new String[] {null}));
        show(StringUtils.lastIndexOfAny("x", new String[] {""}));
    }
}
```

## 逐行核对返回值

```text
[-1]
[0]
[-1]
[1]
```

最后一行是本站追加的对照。原调用 `StringUtils.lastIndexOfAny("", new String[] {""})` 改为 `StringUtils.lastIndexOfAny("x", new String[] {""})` 后，返回 `1`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [取最后一个分隔符之前的文本（StringUtils.substringBeforeLast）](/zh/blog/java-api-stringutils-substringbeforelast/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

给 `show` 加上类型输出后，`StringUtils.lastIndexOfAny("", new String[] {""})` 传进来的是 `Integer` 值 `0`，`StringUtils.lastIndexOfAny(" ", new String[] {""})` 传进来的是 `Integer` 值 `1`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `StringUtils.lastIndexOfAny` 用在自己的数据里，哪一种输入必须与 `-1` 对应的情况分开处理？
