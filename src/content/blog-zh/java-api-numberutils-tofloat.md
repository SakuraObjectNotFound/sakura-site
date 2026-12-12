---
title: "解析单精度小数（NumberUtils.toFloat）"
description: "用 Apache Commons Lang 3.17.0 的 NumberUtils.toFloat 解析单精度小数。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-01-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.toFloat("")` 得到 `0.0`，而 `NumberUtils.toFloat("", 5.0f)` 得到 `5.0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.toFloat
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
        show(NumberUtils.toFloat(""));
        show(NumberUtils.toFloat("", 5.0f));
        show(NumberUtils.toFloat("1.2345"));
        show(NumberUtils.toFloat("x"));
    }
}
```

## 逐行核对返回值

```text
[0.0]
[5.0]
[1.2345]
[0.0]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `NumberUtils.toFloat("")` 改为 `NumberUtils.toFloat("x")` 后，返回 `0.0`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [解析带进制前缀的整数（NumberUtils.createInteger）](/zh/blog/java-api-numberutils-createinteger/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
给同一运算再加一个靠近表示边界的值，区分正常返回、舍入和异常。将这些分支记录在解析器或计算器的入口。

## 思考
把 `NumberUtils.toFloat` 用在自己的数据里，哪一种输入必须与 `0.0` 对应的情况分开处理？
