---
title: "互换大小写（WordUtils.swapCase）"
description: "用 Apache Commons Text 1.13.0 试一次，WordUtils.swapCase(\"I\") 得到 i，WordUtils.swapCase(\"i\") 得到 I。方法只点一次名，参数轮流上场。"
pubDate: 2026-08-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`WordUtils.swapCase("I")` 得到 `i`，而 `WordUtils.swapCase("i")` 得到 `I`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 WordUtils.swapCase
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
        show(WordUtils.swapCase("I"));
        show(WordUtils.swapCase("i"));
        show(WordUtils.swapCase("  "));
        show(WordUtils.swapCase("Ix"));
    }
}
```

## 逐行核对返回值

```text
[i]
[I]
[  ]
[iX]
```

最后一行是本站追加的对照。原调用 `WordUtils.swapCase("I")` 改为 `WordUtils.swapCase("Ix")` 后，返回 `iX`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [将单词首字母改成小写（WordUtils.uncapitalize）](/zh/blog/java-api-wordutils-uncapitalize/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`WordUtils.swapCase("  ")` 返回 `"  "`，长度为 2。再看 `WordUtils.swapCase(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `WordUtils.swapCase` 用在自己的数据里，哪一种输入必须与 `i` 对应的情况分开处理？
