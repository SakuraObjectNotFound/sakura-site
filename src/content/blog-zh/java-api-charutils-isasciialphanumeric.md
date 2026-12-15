---
title: "识别 ASCII 字母和数字（CharUtils.isAsciiAlphanumeric）"
description: "写断言前先猜一次，看看库和你有没有默契。用 Apache Commons Lang 3.17.0 试一次，CharUtils.isAsciiAlphanumeric('3') 得到 true，CharUtils.isAsciiAlphanumeric('-') 得到 false。"
pubDate: 2026-05-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharUtils.isAsciiAlphanumeric('3')` 得到 `true`，而 `CharUtils.isAsciiAlphanumeric('-')` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharUtils.isAsciiAlphanumeric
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
        show(CharUtils.isAsciiAlphanumeric('3'));
        show(CharUtils.isAsciiAlphanumeric('-'));
        show(CharUtils.isAsciiAlphanumeric('a'));
        show(CharUtils.isAsciiAlphanumeric('4'));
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

最后一行是本站追加的对照。原调用 `CharUtils.isAsciiAlphanumeric('3')` 改为 `CharUtils.isAsciiAlphanumeric('4')` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [提取一个字符（CharUtils.toChar）](/zh/blog/java-api-charutils-tochar/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

把 `CharUtils.isAsciiAlphanumeric` 放进 `if`，`CharUtils.isAsciiAlphanumeric('0')` 会进入分支，`CharUtils.isAsciiAlphanumeric('-')` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `CharUtils.isAsciiAlphanumeric` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
