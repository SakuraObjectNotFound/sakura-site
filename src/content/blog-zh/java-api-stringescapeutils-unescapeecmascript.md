---
title: "解开脚本字符串里的转义（StringEscapeUtils.unescapeEcmaScript）"
description: "用 Apache Commons Text 1.13.0 的 StringEscapeUtils.unescapeEcmaScript 解开脚本字符串里的转义。比较 3 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-02-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

资料归档日为 2026-02-19，本文首次发布于 2026-12-12。

先观察前两次调用。`StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` 得到 `8lvc1u+6B#-I`，而 `StringEscapeUtils.unescapeEcmaScript(null)` 得到 `null`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringEscapeUtils.unescapeEcmaScript
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
        show(StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I"));
        show(StringEscapeUtils.unescapeEcmaScript(null));
        show(StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-Ix"));
    }
}
```

## 逐行核对返回值

```text
[8lvc1u+6B#-I]
[null]
[8lvc1u+6B#-Ix]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` 改为 `StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-Ix")` 后，返回 `8lvc1u+6B#-Ix`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [为 HTML 3 内容转义（StringEscapeUtils.escapeHtml3）](/zh/blog/java-api-stringescapeutils-escapehtml3/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
转义取决于文本下一步要进入的格式。往返测试要用同一种格式的读写器；数据再次进入其他格式之前，还要按新边界处理。

## 思考
把 `StringEscapeUtils.unescapeEcmaScript` 用在自己的数据里，哪一种输入必须与 `8lvc1u+6B#-I` 对应的情况分开处理？
