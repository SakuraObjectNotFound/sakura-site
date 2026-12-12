---
title: "限定可打印 ASCII 字符（StringUtils.isAsciiPrintable）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.isAsciiPrintable 限定可打印 ASCII 字符。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-03-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-03-12，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.isAsciiPrintable("")` 得到 `true`，而 `StringUtils.isAsciiPrintable(null)` 得到 `false`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.isAsciiPrintable
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
        show(StringUtils.isAsciiPrintable(""));
        show(StringUtils.isAsciiPrintable(null));
        show(StringUtils.isAsciiPrintable("!ab-c~"));
        show(StringUtils.isAsciiPrintable("x"));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[true]
[true]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.isAsciiPrintable("")` 改为 `StringUtils.isAsciiPrintable("x")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [匹配多个候选前缀（StringUtils.startsWithAny）](/zh/blog/java-api-stringutils-startswithany/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `StringUtils.isAsciiPrintable` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
