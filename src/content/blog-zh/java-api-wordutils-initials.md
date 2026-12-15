---
title: "从多词名称提取首字母（WordUtils.initials）"
description: "给这位工具类同事做个两分钟面试。用 Apache Commons Text 1.13.0 试一次，WordUtils.initials(\"i\") 得到 i，WordUtils.initials(\"I\") 得到 I。"
pubDate: 2026-11-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`WordUtils.initials("i")` 得到 `i`，而 `WordUtils.initials("I")` 得到 `I`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 WordUtils.initials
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
        show(WordUtils.initials("i"));
        show(WordUtils.initials("I"));
        show(WordUtils.initials("Ben J.Lee"));
        show(WordUtils.initials("ix"));
    }
}
```

## 逐行核对返回值

```text
[i]
[I]
[BJ]
[i]
```

最后一行是本站追加的对照。原调用 `WordUtils.initials("i")` 改为 `WordUtils.initials("ix")` 后，返回 `i`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [包裹文本或按宽度换行（WordUtils.wrap）](/zh/blog/java-api-wordutils-wrap/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`WordUtils.initials("i")` 返回 `"i"`，长度为 1。再看 `WordUtils.initials("")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `WordUtils.initials` 用在自己的数据里，哪一种输入必须与 `i` 对应的情况分开处理？
