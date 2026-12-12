---
title: "检查是否存在内容（StringUtils.isNotEmpty）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.isNotEmpty 检查是否存在内容。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-06-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-06-01，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.isNotEmpty("")` 得到 `false`，而 `StringUtils.isNotEmpty("a")` 得到 `true`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.isNotEmpty
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.isNotEmpty(""));
        show(StringUtils.isNotEmpty("a"));
        show(StringUtils.isNotEmpty("  foo  "));
        show(StringUtils.isNotEmpty("x"));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[true]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.isNotEmpty("")` 改为 `StringUtils.isNotEmpty("x")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [删除两端可裁剪字符（StringUtils.trim）](/zh/blog/java-api-stringutils-trim/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
在接口测试里分开记录字段缺失、空字符串和明确传入的值。提前合并状态，后续就无法知道调用者当时表达了什么。

## 思考
把 `StringUtils.isNotEmpty` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
