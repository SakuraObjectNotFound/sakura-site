---
title: "只匹配明确的真值（BooleanUtils.isTrue）"
description: "用 Apache Commons Lang 3.17.0 的 BooleanUtils.isTrue 只匹配明确的真值。比较 3 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-02-11，本文首次发布于 2026-12-12。

先观察前两次调用。`BooleanUtils.isTrue(null)` 得到 `false`，而 `BooleanUtils.isTrue(Boolean.TRUE)` 得到 `true`。这对输入可以作为升级库时最小的一组检查。

## 运行 BooleanUtils.isTrue
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.BooleanUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(BooleanUtils.isTrue(null));
        show(BooleanUtils.isTrue(Boolean.TRUE));
        show(BooleanUtils.isTrue(Boolean.FALSE));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只匹配明确的假值（BooleanUtils.isFalse）](/zh/blog/java-api-booleanutils-isfalse/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
在接口测试里分开记录字段缺失、空字符串和明确传入的值。提前合并状态，后续就无法知道调用者当时表达了什么。

## 思考
把 `BooleanUtils.isTrue` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
