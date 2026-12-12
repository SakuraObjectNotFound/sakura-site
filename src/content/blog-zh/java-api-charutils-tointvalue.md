---
title: "读取数字字符的数值（CharUtils.toIntValue）"
description: "用 Apache Commons Lang 3.17.0 的 CharUtils.toIntValue 读取数字字符的数值。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-12-10，本文首次发布于 2026-12-12。

先观察前两次调用。`CharUtils.toIntValue('7')` 得到 `7`，而 `CharUtils.toIntValue('0')` 得到 `0`。这对输入可以作为升级库时最小的一组检查。

## 运行 CharUtils.toIntValue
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
        show(CharUtils.toIntValue('7'));
        show(CharUtils.toIntValue('0'));
        show(CharUtils.toIntValue('5'));
        show(CharUtils.toIntValue('8'));
    }
}
```

## 逐行核对返回值

```text
[7]
[0]
[5]
[8]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `CharUtils.toIntValue('7')` 改为 `CharUtils.toIntValue('8')` 后，返回 `8`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [限制为 ASCII 小写字母（CharUtils.isAsciiAlphaLower）](/zh/blog/java-api-charutils-isasciialphalower/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
将这些调用放到真正读写该值的边界，连同预期返回值一起保留。升级依赖时用相同输入再跑一次，就能定位是哪一步改变了行为。

## 思考
把 `CharUtils.toIntValue` 用在自己的数据里，哪一种输入必须与 `7` 对应的情况分开处理？
