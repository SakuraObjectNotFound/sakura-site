---
title: "忽略大小写替换字面内容（StringUtils.replaceIgnoreCase）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceIgnoreCase(\"FOO\", \"\", \"any\") 得到 FOO，StringUtils.replaceIgnoreCase(\"\", null, null) 得到 \"\"。空值怎么处理？先让 null 在样例里走一趟。"
pubDate: 2026-08-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.replaceIgnoreCase("FOO", "", "any")` 得到 `FOO`，而 `StringUtils.replaceIgnoreCase("", null, null)` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.replaceIgnoreCase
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
        show(StringUtils.replaceIgnoreCase("FOO", "", "any"));
        show(StringUtils.replaceIgnoreCase("", null, null));
        show(StringUtils.replaceIgnoreCase(null, null, null));
        show(StringUtils.replaceIgnoreCase("FOOx", "", "any"));
    }
}
```

## 逐行核对返回值

```text
[FOO]
[]
[null]
[FOOx]
```

最后一行是本站追加的对照。原调用 `StringUtils.replaceIgnoreCase("FOO", "", "any")` 改为 `StringUtils.replaceIgnoreCase("FOOx", "", "any")` 后，返回 `FOOx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [去掉成对的包裹标记（StringUtils.unwrap）](/zh/blog/java-api-stringutils-unwrap/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`StringUtils.replaceIgnoreCase("FOO", "", "any")` 返回 `"FOO"`，长度为 3。再看 `StringUtils.replaceIgnoreCase("", "", "any")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.replaceIgnoreCase` 用在自己的数据里，哪一种输入必须与 `FOO` 对应的情况分开处理？
