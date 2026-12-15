---
title: "为居中文本补齐宽度（StringUtils.center）"
description: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.center(\"\", 4) 得到 \"    \"，StringUtils.center(\"a\", 5) 得到 \"  a  \"。"
pubDate: 2026-04-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.center("", 4)` 得到 `"    "`，而 `StringUtils.center("a", 5)` 得到 `"  a  "`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.center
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
        show(StringUtils.center("", 4));
        show(StringUtils.center("a", 5));
        show(StringUtils.center("a", 4));
        show(StringUtils.center("x", 4));
    }
}
```

## 逐行核对返回值

```text
[    ]
[  a  ]
[ a  ]
[ x  ]
```

最后一行是本站追加的对照。原调用 `StringUtils.center("", 4)` 改为 `StringUtils.center("x", 4)` 后，返回 `" x  "`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [判断一组字段是否全部空白（StringUtils.isAllBlank）](/zh/blog/java-api-stringutils-isallblank/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`StringUtils.center("a", 5)` 返回 `"  a  "`，长度为 5。再看 `StringUtils.center("", 5)`，结果是 `"     "`，长度为 5。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.center` 用在自己的数据里，哪一种输入必须与 `"    "` 对应的情况分开处理？
