---
title: "识别可以直接解析的数字文本（NumberUtils.isParsable）"
description: "用 Apache Commons Lang 3.17.0 的 NumberUtils.isParsable 识别可以直接解析的数字文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-06-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-06-17，本文首次发布于 2026-12-12。

先观察前两次调用。`NumberUtils.isParsable("")` 得到 `false`，而 `NumberUtils.isParsable("64")` 得到 `true`。这对输入可以作为升级库时最小的一组检查。

## 运行 NumberUtils.isParsable
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
        show(NumberUtils.isParsable(""));
        show(NumberUtils.isParsable("64"));
        show(NumberUtils.isParsable("-.236"));
        show(NumberUtils.isParsable("x"));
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
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `NumberUtils.isParsable("")` 改为 `NumberUtils.isParsable("x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [解析短整数（NumberUtils.toShort）](/zh/blog/java-api-numberutils-toshort/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
给同一运算再加一个靠近表示边界的值，区分正常返回、舍入和异常。将这些分支记录在解析器或计算器的入口。

## 思考
把 `NumberUtils.isParsable` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
