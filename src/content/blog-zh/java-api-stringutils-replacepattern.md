---
title: "替换可跨行的正则匹配（StringUtils.replacePattern）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.replacePattern 替换可跨行的正则匹配。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-10-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-10-08，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.replacePattern("", "", "zzz")` 得到 `zzz`，而 `StringUtils.replacePattern("any", "", null)` 得到 `any`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.replacePattern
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
        show(StringUtils.replacePattern("", "", "zzz"));
        show(StringUtils.replacePattern("any", "", null));
        show(StringUtils.replacePattern("ABCabc123", "[a-z]", "_"));
        show(StringUtils.replacePattern("x", "", "zzz"));
    }
}
```

## 逐行核对返回值

```text
[zzz]
[any]
[ABC___123]
[zzzxzzz]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.replacePattern("", "", "zzz")` 改为 `StringUtils.replacePattern("x", "", "zzz")` 后，返回 `zzzxzzz`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [多轮应用成组替换规则（StringUtils.replaceEachRepeatedly）](/zh/blog/java-api-stringutils-replaceeachrepeatedly/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
取第一次返回的文本再运行同一规则，检查第二次是否还会改变内容。这个测试能帮助判断导入任务重试时能否复用已处理的字段。

## 思考
把 `StringUtils.replacePattern` 用在自己的数据里，哪一种输入必须与 `zzz` 对应的情况分开处理？
