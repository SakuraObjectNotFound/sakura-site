---
title: "把首字符改为大写（WordUtils.capitalize）"
description: "再熟悉的工具方法，也值得出两道口算题。用 Apache Commons Text 1.13.0 试一次，WordUtils.capitalize(\"I\") 得到 I，WordUtils.capitalize(\"  \") 得到 \"  \"。"
pubDate: 2026-01-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`WordUtils.capitalize("I")` 得到 `I`，而 `WordUtils.capitalize("  ")` 得到 `"  "`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 WordUtils.capitalize
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.WordUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(WordUtils.capitalize("I"));
        show(WordUtils.capitalize("  "));
        show(WordUtils.capitalize("i am HERE 123"));
        show(WordUtils.capitalize("Ix"));
    }
}
```

## 逐行核对返回值

```text
[I]
[  ]
[I Am HERE 123]
[Ix]
```

最后一行是本站追加的对照。原调用 `WordUtils.capitalize("I")` 改为 `WordUtils.capitalize("Ix")` 后，返回 `Ix`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`WordUtils.capitalize("  ")` 返回 `"  "`，长度为 2。再看 `WordUtils.capitalize(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `WordUtils.capitalize` 用在自己的数据里，哪一种输入必须与 `I` 对应的情况分开处理？
