---
title: "筛选 ASCII 字母（CharUtils.isAsciiAlpha）"
description: "升级那天，把这份小抄翻出来。用 Apache Commons Lang 3.17.0 试一次，CharUtils.isAsciiAlpha('3') 得到 false，CharUtils.isAsciiAlpha('A') 得到 true。"
pubDate: 2026-01-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharUtils.isAsciiAlpha('3')` 得到 `false`，而 `CharUtils.isAsciiAlpha('A')` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharUtils.isAsciiAlpha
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
        show(CharUtils.isAsciiAlpha('3'));
        show(CharUtils.isAsciiAlpha('A'));
        show(CharUtils.isAsciiAlpha('a'));
        show(CharUtils.isAsciiAlpha('4'));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[false]
```

最后一行是本站追加的对照。原调用 `CharUtils.isAsciiAlpha('3')` 改为 `CharUtils.isAsciiAlpha('4')` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

把 `CharUtils.isAsciiAlpha` 放进 `if`，`CharUtils.isAsciiAlpha('A')` 会进入分支，`CharUtils.isAsciiAlpha('0')` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `CharUtils.isAsciiAlpha` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
