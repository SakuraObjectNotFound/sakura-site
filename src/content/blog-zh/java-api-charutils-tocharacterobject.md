---
title: "将输入转为字符对象（CharUtils.toCharacterObject）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，CharUtils.toCharacterObject('a') 得到 a，CharUtils.toCharacterObject(\"\") 得到 null。"
pubDate: 2026-09-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharUtils.toCharacterObject('a')` 得到 `a`，而 `CharUtils.toCharacterObject("")` 得到 `null`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharUtils.toCharacterObject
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
        show(CharUtils.toCharacterObject('a'));
        show(CharUtils.toCharacterObject(""));
        show(CharUtils.toCharacterObject(null));
        show(CharUtils.toCharacterObject('X'));
    }
}
```

## 逐行核对返回值

```text
[a]
[null]
[null]
[X]
```

最后一行是本站追加的对照。原调用 `CharUtils.toCharacterObject('a')` 改为 `CharUtils.toCharacterObject('X')` 后，返回 `X`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [将值转为文本（CharUtils.toString）](/zh/blog/java-api-charutils-tostring/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

我会为 `CharUtils.toCharacterObject("")` 和 `CharUtils.toCharacterObject(" ")` 分别保留断言。前者返回 `null`，后者返回 `' '`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `CharUtils.toCharacterObject` 究竟返回了什么。

## 思考

把 `CharUtils.toCharacterObject` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
