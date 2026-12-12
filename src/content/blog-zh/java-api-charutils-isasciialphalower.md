---
title: "限制为 ASCII 小写字母（CharUtils.isAsciiAlphaLower）"
description: "用 Apache Commons Lang 3.17.0 的 CharUtils.isAsciiAlphaLower 限制为 ASCII 小写字母。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-12-09，本文首次发布于 2026-12-12。

先观察前两次调用。`CharUtils.isAsciiAlphaLower('3')` 得到 `false`，而 `CharUtils.isAsciiAlphaLower('a')` 得到 `true`。这对输入可以作为升级库时最小的一组检查。

## 运行 CharUtils.isAsciiAlphaLower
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
        show(CharUtils.isAsciiAlphaLower('3'));
        show(CharUtils.isAsciiAlphaLower('a'));
        show(CharUtils.isAsciiAlphaLower('A'));
        show(CharUtils.isAsciiAlphaLower('4'));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
[false]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `CharUtils.isAsciiAlphaLower('3')` 改为 `CharUtils.isAsciiAlphaLower('4')` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [判断 ASCII 数字字符（CharUtils.isAsciiNumeric）](/zh/blog/java-api-charutils-isasciinumeric/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `CharUtils.isAsciiAlphaLower` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
