---
title: "把显示文字改成小写（StringUtils.lowerCase）"
description: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.lowerCase(\"fOo test THING\") 得到 foo test thing，StringUtils.lowerCase(\"\") 得到 \"\"。"
pubDate: 2026-07-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.lowerCase("fOo test THING")` 得到 `foo test thing`，而 `StringUtils.lowerCase("")` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.lowerCase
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
        show(StringUtils.lowerCase("fOo test THING"));
        show(StringUtils.lowerCase(""));
        show(StringUtils.lowerCase(null));
        show(StringUtils.lowerCase("fOo test THINGx"));
    }
}
```

## 逐行核对返回值

```text
[foo test thing]
[]
[null]
[foo test thingx]
```

最后一行是本站追加的对照。原调用 `StringUtils.lowerCase("fOo test THING")` 改为 `StringUtils.lowerCase("fOo test THINGx")` 后，返回 `foo test thingx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [选择第一个长度非零的字段（StringUtils.firstNonEmpty）](/zh/blog/java-api-stringutils-firstnonempty/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

`StringUtils.lowerCase("")` 返回 `""`，长度为 0。再看 `StringUtils.lowerCase(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.lowerCase` 用在自己的数据里，哪一种输入必须与 `foo test thing` 对应的情况分开处理？
