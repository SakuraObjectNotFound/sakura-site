---
title: "清理文本开头的指定字符（StringUtils.stripStart）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.stripStart(\"  abc  \", \"\") 得到 \"  abc  \"，StringUtils.stripStart(\"  abc  \", \" \") 得到 \"abc  \"。空字符串往这一站，方法名够解释吗？"
pubDate: 2026-02-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.stripStart("  abc  ", "")` 得到 `"  abc  "`，而 `StringUtils.stripStart("  abc  ", " ")` 得到 `"abc  "`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.stripStart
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
        show(StringUtils.stripStart("  abc  ", ""));
        show(StringUtils.stripStart("  abc  ", " "));
        show(StringUtils.stripStart("        ", ""));
        show(StringUtils.stripStart("  abc  x", ""));
    }
}
```

## 逐行核对返回值

```text
[  abc  ]
[abc  ]
[        ]
[  abc  x]
```

最后一行是本站追加的对照。原调用 `StringUtils.stripStart("  abc  ", "")` 改为 `StringUtils.stripStart("  abc  x", "")` 后，返回 `"  abc  x"`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [按分隔符反转字段顺序（StringUtils.reverseDelimited）](/zh/blog/java-api-stringutils-reversedelimited/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

`StringUtils.stripStart("  abc  ", "")` 返回 `"  abc  "`，长度为 7。再看 `StringUtils.stripStart(" ", "")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.stripStart` 用在自己的数据里，哪一种输入必须与 `"  abc  "` 对应的情况分开处理？
