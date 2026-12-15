---
title: "为字段补齐右边（StringUtils.rightPad）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.rightPad(\"\", 5) 得到 \"     \"，StringUtils.rightPad(\"abc\", 2) 得到 abc。"
pubDate: 2026-09-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.rightPad("", 5)` 得到 `"     "`，而 `StringUtils.rightPad("abc", 2)` 得到 `abc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.rightPad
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
        show(StringUtils.rightPad("", 5));
        show(StringUtils.rightPad("abc", 2));
        show(StringUtils.rightPad("abc", 5));
        show(StringUtils.rightPad("x", 5));
    }
}
```

## 逐行核对返回值

```text
[     ]
[abc]
[abc  ]
[x    ]
```

最后一行是本站追加的对照。原调用 `StringUtils.rightPad("", 5)` 改为 `StringUtils.rightPad("x", 5)` 后，返回 `"x    "`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [把首字符改为大写（StringUtils.capitalize）](/zh/blog/java-api-stringutils-capitalize/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

`StringUtils.rightPad("", 5)` 返回 `"     "`，长度为 5。再看 `StringUtils.rightPad("x", 5)`，结果是 `"x    "`，长度为 5。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.rightPad` 用在自己的数据里，哪一种输入必须与 `"     "` 对应的情况分开处理？
