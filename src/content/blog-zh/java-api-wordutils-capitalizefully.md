---
title: "规范单词的首字母和其余字母（WordUtils.capitalizeFully）"
description: "代码评审现场，哪一行更值得留作回归测试？用 Apache Commons Text 1.13.0 试一次，WordUtils.capitalizeFully(\"i\") 得到 I，WordUtils.capitalizeFully(\"  \") 得到 \"  \"。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`WordUtils.capitalizeFully("i")` 得到 `I`，而 `WordUtils.capitalizeFully("  ")` 得到 `"  "`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 WordUtils.capitalizeFully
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
        show(WordUtils.capitalizeFully("i"));
        show(WordUtils.capitalizeFully("  "));
        show(WordUtils.capitalizeFully("alphabet"));
        show(WordUtils.capitalizeFully("ix"));
    }
}
```

## 逐行核对返回值

```text
[I]
[  ]
[Alphabet]
[Ix]
```

最后一行是本站追加的对照。原调用 `WordUtils.capitalizeFully("i")` 改为 `WordUtils.capitalizeFully("ix")` 后，返回 `Ix`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [从多词名称提取首字母（WordUtils.initials）](/zh/blog/java-api-wordutils-initials/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`WordUtils.capitalizeFully("  ")` 返回 `"  "`，长度为 2。再看 `WordUtils.capitalizeFully(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `WordUtils.capitalizeFully` 用在自己的数据里，哪一种输入必须与 `I` 对应的情况分开处理？
