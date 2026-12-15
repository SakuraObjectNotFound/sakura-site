---
title: "将值转为文本（CharUtils.toString）"
description: "用 Apache Commons Lang 3.17.0 试一次，CharUtils.toString('a') 得到 a，CharUtils.toString(null) 得到 null。null 也来参加测试了，给它留个座。"
pubDate: 2026-08-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharUtils.toString('a')` 得到 `a`，而 `CharUtils.toString(null)` 得到 `null`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharUtils.toString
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
        show(CharUtils.toString('a'));
        show(CharUtils.toString(null));
        show(CharUtils.toString('X'));
    }
}
```

## 逐行核对返回值

```text
[a]
[null]
[X]
```

最后一行是本站追加的对照。原调用 `CharUtils.toString('a')` 改为 `CharUtils.toString('X')` 后，返回 `X`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [识别 ASCII 字母和数字（CharUtils.isAsciiAlphanumeric）](/zh/blog/java-api-charutils-isasciialphanumeric/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

我会为 `CharUtils.toString('a')` 和 `CharUtils.toString(null)` 分别保留断言。前者返回 `"a"`，后者返回 `null`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `CharUtils.toString` 究竟返回了什么。

## 思考

把 `CharUtils.toString` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
