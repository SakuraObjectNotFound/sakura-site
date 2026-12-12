---
title: "显示字符的 Unicode 转义（CharUtils.unicodeEscaped）"
description: "用 Apache Commons Lang 3.17.0 的 CharUtils.unicodeEscaped 显示字符的 Unicode 转义。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-01-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-01-10，本文首次发布于 2026-12-12。

先观察前两次调用。`CharUtils.unicodeEscaped('L')` 得到 `\u004c`，而 `CharUtils.unicodeEscaped('A')` 得到 `\u0041`。这对输入可以作为升级库时最小的一组检查。

## 运行 CharUtils.unicodeEscaped
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharUtils.unicodeEscaped('L'));
        show(CharUtils.unicodeEscaped('A'));
        show(CharUtils.unicodeEscaped(null));
        show(CharUtils.unicodeEscaped('X'));
    }
}
```

## 逐行核对返回值

```text
[\u004c]
[\u0041]
[null]
[\u0058]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `CharUtils.unicodeEscaped('L')` 改为 `CharUtils.unicodeEscaped('X')` 后，返回 `\u0058`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
转义取决于文本下一步要进入的格式。往返测试要用同一种格式的读写器；数据再次进入其他格式之前，还要按新边界处理。

## 思考
把 `CharUtils.unicodeEscaped` 用在自己的数据里，哪一种输入必须与 `\u004c` 对应的情况分开处理？
