---
title: "忽略大小写从尾端查找（StringUtils.lastIndexOfIgnoreCase）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.lastIndexOfIgnoreCase(\"\", \"\") 得到 0，StringUtils.lastIndexOfIgnoreCase(\"\", \"a\") 得到 -1。空字符串往这一站，方法名够解释吗？"
pubDate: 2026-11-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.lastIndexOfIgnoreCase("", "")` 得到 `0`，而 `StringUtils.lastIndexOfIgnoreCase("", "a")` 得到 `-1`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.lastIndexOfIgnoreCase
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
        show(StringUtils.lastIndexOfIgnoreCase("", ""));
        show(StringUtils.lastIndexOfIgnoreCase("", "a"));
        show(StringUtils.lastIndexOfIgnoreCase("aab", "AAB"));
        show(StringUtils.lastIndexOfIgnoreCase("x", ""));
    }
}
```

## 逐行核对返回值

```text
[0]
[-1]
[0]
[1]
```

最后一行是本站追加的对照。原调用 `StringUtils.lastIndexOfIgnoreCase("", "")` 改为 `StringUtils.lastIndexOfIgnoreCase("x", "")` 后，返回 `1`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [取两个边界标记之间的文本（StringUtils.substringBetween）](/zh/blog/java-api-stringutils-substringbetween/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

给 `show` 加上类型输出后，`StringUtils.lastIndexOfIgnoreCase("", "")` 传进来的是 `Integer` 值 `0`，`StringUtils.lastIndexOfIgnoreCase(" ", "")` 传进来的是 `Integer` 值 `1`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `StringUtils.lastIndexOfIgnoreCase` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
