---
title: "删除集合内的字符（CharSetUtils.delete）"
description: "用 Apache Commons Lang 3.17.0 的 CharSetUtils.delete 删除集合内的字符。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-04-27，本文首次发布于 2026-12-12。

先观察前两次调用。`CharSetUtils.delete("hello")` 得到 `hello`，而 `CharSetUtils.delete("hello", "l")` 得到 `heo`。这对输入可以作为升级库时最小的一组检查。

## 运行 CharSetUtils.delete
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharSetUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharSetUtils.delete("hello"));
        show(CharSetUtils.delete("hello", "l"));
        show(CharSetUtils.delete("hello", "el"));
        show(CharSetUtils.delete("hellox"));
    }
}
```

## 逐行核对返回值

```text
[hello]
[heo]
[ho]
[hellox]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `CharSetUtils.delete("hello")` 改为 `CharSetUtils.delete("hellox")` 后，返回 `hellox`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只保留集合内的字符（CharSetUtils.keep）](/zh/blog/java-api-charsetutils-keep/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
取第一次返回的文本再运行同一规则，检查第二次是否还会改变内容。这个测试能帮助判断导入任务重试时能否复用已处理的字段。

## 思考
把 `CharSetUtils.delete` 用在自己的数据里，哪一种输入必须与 `hello` 对应的情况分开处理？
