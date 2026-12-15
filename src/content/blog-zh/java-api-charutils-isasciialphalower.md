---
title: "限制为 ASCII 小写字母（CharUtils.isAsciiAlphaLower）"
description: "两条样例，够不够戳破对方法名的第一印象？用 Apache Commons Lang 3.17.0 试一次，CharUtils.isAsciiAlphaLower('3') 得到 false，CharUtils.isAsciiAlphaLower('a') 得到 true。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharUtils.isAsciiAlphaLower('3')` 得到 `false`，而 `CharUtils.isAsciiAlphaLower('a')` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharUtils.isAsciiAlphaLower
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

最后一行是本站追加的对照。原调用 `CharUtils.isAsciiAlphaLower('3')` 改为 `CharUtils.isAsciiAlphaLower('4')` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [判断 ASCII 数字字符（CharUtils.isAsciiNumeric）](/zh/blog/java-api-charutils-isasciinumeric/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

把 `CharUtils.isAsciiAlphaLower` 放进 `if`，`CharUtils.isAsciiAlphaLower('a')` 会进入分支，`CharUtils.isAsciiAlphaLower('0')` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `CharUtils.isAsciiAlphaLower` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
