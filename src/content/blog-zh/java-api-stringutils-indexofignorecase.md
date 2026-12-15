---
title: "忽略大小写寻找起点（StringUtils.indexOfIgnoreCase）"
description: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.indexOfIgnoreCase(\"\", \"\") 得到 0，StringUtils.indexOfIgnoreCase(\"\", null) 得到 -1。"
pubDate: 2026-04-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.indexOfIgnoreCase("", "")` 得到 `0`，而 `StringUtils.indexOfIgnoreCase("", null)` 得到 `-1`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.indexOfIgnoreCase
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
        show(StringUtils.indexOfIgnoreCase("", ""));
        show(StringUtils.indexOfIgnoreCase("", null));
        show(StringUtils.indexOfIgnoreCase("aab", "AB", 1));
        show(StringUtils.indexOfIgnoreCase("x", ""));
    }
}
```

## 逐行核对返回值

```text
[0]
[-1]
[1]
[0]
```

最后一行是本站追加的对照。原调用 `StringUtils.indexOfIgnoreCase("", "")` 改为 `StringUtils.indexOfIgnoreCase("x", "")` 后，返回 `0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [定位第一次出现的位置（StringUtils.indexOf）](/zh/blog/java-api-stringutils-indexof/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

给 `show` 加上类型输出后，`StringUtils.indexOfIgnoreCase("", "")` 传进来的是 `Integer` 值 `0`，`StringUtils.indexOfIgnoreCase("", " ")` 传进来的是 `Integer` 值 `-1`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `StringUtils.indexOfIgnoreCase` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
