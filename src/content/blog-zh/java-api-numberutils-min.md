---
title: "选出一组数的最小值（NumberUtils.min）"
description: "用 Apache Commons Lang 3.17.0 的 NumberUtils.min 选出一组数的最小值。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-05-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.min(5)` 得到 `5`，而 `NumberUtils.min(5.12)` 得到 `5.12`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.min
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
        show(NumberUtils.min(5));
        show(NumberUtils.min(5.12));
        show(NumberUtils.min(5.9f));
        show(NumberUtils.min(6));
    }
}
```

## 逐行核对返回值

```text
[5]
[5.12]
[5.9]
[6]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `NumberUtils.min(5)` 改为 `NumberUtils.min(6)` 后，返回 `6`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [读取浮点字段并观察默认值（NumberUtils.toDouble）](/zh/blog/java-api-numberutils-todouble/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
给同一运算再加一个靠近表示边界的值，区分正常返回、舍入和异常。将这些分支记录在解析器或计算器的入口。

## 思考
把 `NumberUtils.min` 用在自己的数据里，哪一种输入必须与 `5` 对应的情况分开处理？
