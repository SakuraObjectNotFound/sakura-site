---
title: "统计非重叠匹配（StringUtils.countMatches）"
description: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Lang 3.17.0 试一次，StringUtils.countMatches(\"\", \"\") 得到 0，StringUtils.countMatches(\"abba\", \"a\") 得到 2。"
pubDate: 2026-10-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.countMatches("", "")` 得到 `0`，而 `StringUtils.countMatches("abba", "a")` 得到 `2`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.countMatches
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
        show(StringUtils.countMatches("", ""));
        show(StringUtils.countMatches("abba", "a"));
        show(StringUtils.countMatches("abba", "ab"));
        show(StringUtils.countMatches("x", ""));
    }
}
```

## 逐行核对返回值

```text
[0]
[2]
[1]
[0]
```

最后一行是本站追加的对照。原调用 `StringUtils.countMatches("", "")` 改为 `StringUtils.countMatches("x", "")` 后，返回 `0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [环形移动字符串（StringUtils.rotate）](/zh/blog/java-api-stringutils-rotate/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

给 `show` 加上类型输出后，`StringUtils.countMatches("abba", "a")` 传进来的是 `Integer` 值 `2`，`StringUtils.countMatches("ab", "")` 传进来的是 `Integer` 值 `0`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `StringUtils.countMatches` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
