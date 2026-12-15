---
title: "将文本转换为大写（StringUtils.upperCase）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.upperCase(\"fOo test THING\") 得到 FOO TEST THING，StringUtils.upperCase(\"\") 得到 \"\"。空字符串往这一站，方法名够解释吗？"
pubDate: 2026-06-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.upperCase("fOo test THING")` 得到 `FOO TEST THING`，而 `StringUtils.upperCase("")` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.upperCase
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
        show(StringUtils.upperCase("fOo test THING"));
        show(StringUtils.upperCase(""));
        show(StringUtils.upperCase(null));
        show(StringUtils.upperCase("fOo test THINGx"));
    }
}
```

## 逐行核对返回值

```text
[FOO TEST THING]
[]
[null]
[FOO TEST THINGX]
```

最后一行是本站追加的对照。原调用 `StringUtils.upperCase("fOo test THING")` 改为 `StringUtils.upperCase("fOo test THINGx")` 后，返回 `FOO TEST THINGX`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [组合多个字段为单个文本（StringUtils.join）](/zh/blog/java-api-stringutils-join/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`StringUtils.upperCase("")` 返回 `""`，长度为 0。再看 `StringUtils.upperCase(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.upperCase` 用在自己的数据里，哪一种输入必须与 `FOO TEST THING` 对应的情况分开处理？
