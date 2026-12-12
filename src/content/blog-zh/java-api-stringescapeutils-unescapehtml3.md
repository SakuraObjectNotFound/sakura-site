---
title: "还原 HTML 3 字符实体（StringEscapeUtils.unescapeHtml3）"
description: "用 Apache Commons Text 1.13.0 的 StringEscapeUtils.unescapeHtml3 还原 HTML 3 字符实体。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-06-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`StringEscapeUtils.unescapeHtml3("Hello&;World")` 得到 `Hello&;World`，而 `StringEscapeUtils.unescapeHtml3("Hello&#;World")` 得到 `Hello&#;World`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringEscapeUtils.unescapeHtml3
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.StringEscapeUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringEscapeUtils.unescapeHtml3("Hello&;World"));
        show(StringEscapeUtils.unescapeHtml3("Hello&#;World"));
        show(StringEscapeUtils.unescapeHtml3("Hello&# ;World"));
        show(StringEscapeUtils.unescapeHtml3("Hello&;Worldx"));
    }
}
```

## 逐行核对返回值

```text
[Hello&;World]
[Hello&#;World]
[Hello&# ;World]
[Hello&;Worldx]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringEscapeUtils.unescapeHtml3("Hello&;World")` 改为 `StringEscapeUtils.unescapeHtml3("Hello&;Worldx")` 后，返回 `Hello&;Worldx`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [读回带引号的 CSV 字段（StringEscapeUtils.unescapeCsv）](/zh/blog/java-api-stringescapeutils-unescapecsv/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
转义取决于文本下一步要进入的格式。往返测试要用同一种格式的读写器；数据再次进入其他格式之前，还要按新边界处理。

## 思考
把 `StringEscapeUtils.unescapeHtml3` 用在自己的数据里，哪一种输入必须与 `Hello&;World` 对应的情况分开处理？
