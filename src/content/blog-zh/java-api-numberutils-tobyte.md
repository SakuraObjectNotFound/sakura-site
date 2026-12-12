---
title: "读取单字节整数（NumberUtils.toByte）"
description: "用 Apache Commons Lang 3.17.0 的 NumberUtils.toByte 读取单字节整数。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-06-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.toByte("")` 得到 `0`，而 `NumberUtils.toByte("123")` 得到 `123`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.toByte
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.toByte(""));
        show(NumberUtils.toByte("123"));
        show(NumberUtils.toByte("", (byte) 5));
        show(NumberUtils.toByte("x"));
    }
}
```

## 逐行核对返回值

```text
[0]
[123]
[5]
[0]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `NumberUtils.toByte("")` 改为 `NumberUtils.toByte("x")` 后，返回 `0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [识别可以直接解析的数字文本（NumberUtils.isParsable）](/zh/blog/java-api-numberutils-isparsable/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
给同一运算再加一个靠近表示边界的值，区分正常返回、舍入和异常。将这些分支记录在解析器或计算器的入口。

## 思考
把 `NumberUtils.toByte` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？
