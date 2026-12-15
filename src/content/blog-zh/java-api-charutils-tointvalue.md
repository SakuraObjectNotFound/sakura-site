---
title: "读取数字字符的数值（CharUtils.toIntValue）"
description: "把这两行塞进测试，给未来的自己省一次挠头。用 Apache Commons Lang 3.17.0 试一次，CharUtils.toIntValue('7') 得到 7，CharUtils.toIntValue('0') 得到 0。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharUtils.toIntValue('7')` 得到 `7`，而 `CharUtils.toIntValue('0')` 得到 `0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharUtils.toIntValue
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

最后一行是本站追加的对照。原调用 `CharUtils.toIntValue('7')` 改为 `CharUtils.toIntValue('8')` 后，返回 `8`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [限制为 ASCII 小写字母（CharUtils.isAsciiAlphaLower）](/zh/blog/java-api-charutils-isasciialphalower/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

给 `show` 加上类型输出后，`CharUtils.toIntValue('7')` 传进来的是 `Integer` 值 `7`，`CharUtils.toIntValue('1')` 传进来的是 `Integer` 值 `1`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `CharUtils.toIntValue` 用在自己的数据里，哪一种输入必须与 `7` 对应的情况分开处理？
