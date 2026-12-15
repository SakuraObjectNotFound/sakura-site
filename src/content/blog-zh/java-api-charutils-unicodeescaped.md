---
title: "显示字符的 Unicode 转义（CharUtils.unicodeEscaped）"
description: "用 Apache Commons Lang 3.17.0 试一次，CharUtils.unicodeEscaped('L') 得到 \\u004c，CharUtils.unicodeEscaped('A') 得到 \\u0041。先遮住等号右边，考考肌肉记忆。"
pubDate: 2026-01-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharUtils.unicodeEscaped('L')` 得到 `\u004c`，而 `CharUtils.unicodeEscaped('A')` 得到 `\u0041`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharUtils.unicodeEscaped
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

最后一行是本站追加的对照。原调用 `CharUtils.unicodeEscaped('L')` 改为 `CharUtils.unicodeEscaped('X')` 后，返回 `\u0058`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

我会为 `CharUtils.unicodeEscaped('L')` 和 `CharUtils.unicodeEscaped(null)` 分别保留断言。前者返回 `"\\u004c"`，后者返回 `null`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `CharUtils.unicodeEscaped` 究竟返回了什么。

## 思考

把 `CharUtils.unicodeEscaped` 用在自己的数据里，哪一种输入必须与 `\u004c` 对应的情况分开处理？
