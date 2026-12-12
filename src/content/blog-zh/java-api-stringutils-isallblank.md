---
title: "判断一组字段是否全部空白（StringUtils.isAllBlank）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.isAllBlank 判断一组字段是否全部空白。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-04-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isAllBlank(null, "a")` 得到 `false`，而 `StringUtils.isAllBlank(null, " ")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isAllBlank
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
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
        show(StringUtils.isAllBlank(null, "a"));
        show(StringUtils.isAllBlank(null, " "));
        show(StringUtils.isAllBlank("  bob  ", null));
        show(StringUtils.isAllBlank(null, "ax"));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
[false]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.isAllBlank(null, "a")` 改为 `StringUtils.isAllBlank(null, "ax")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [从末端计数匹配位置（StringUtils.lastOrdinalIndexOf）](/zh/blog/java-api-stringutils-lastordinalindexof/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
在接口测试里分开记录字段缺失、空字符串和明确传入的值。提前合并状态，后续就无法知道调用者当时表达了什么。

## 思考
把 `StringUtils.isAllBlank` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
