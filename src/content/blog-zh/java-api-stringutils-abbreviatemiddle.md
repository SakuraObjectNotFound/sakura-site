---
title: "保留头尾并缩短文本中段（StringUtils.abbreviateMiddle）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.abbreviateMiddle 保留头尾并缩短文本中段。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-02-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-02-05，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.abbreviateMiddle("a", ".", 1)` 得到 `a`，而 `StringUtils.abbreviateMiddle("abc", ".", 3)` 得到 `abc`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.abbreviateMiddle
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
        show(StringUtils.abbreviateMiddle("a", ".", 1));
        show(StringUtils.abbreviateMiddle("abc", ".", 3));
        show(StringUtils.abbreviateMiddle("abcd", ".", 3));
        show(StringUtils.abbreviateMiddle("ax", ".", 1));
    }
}
```

## 逐行核对返回值

```text
[a]
[abc]
[a.d]
[ax]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.abbreviateMiddle("a", ".", 1)` 改为 `StringUtils.abbreviateMiddle("ax", ".", 1)` 后，返回 `ax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只替换第一处字面匹配（StringUtils.replaceOnce）](/zh/blog/java-api-stringutils-replaceonce/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
取第一次返回的文本再运行同一规则，检查第二次是否还会改变内容。这个测试能帮助判断导入任务重试时能否复用已处理的字段。

## 思考
把 `StringUtils.abbreviateMiddle` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
