---
title: "去掉成对的包裹标记（StringUtils.unwrap）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.unwrap 去掉成对的包裹标记。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.unwrap("a", "a")` 得到 `a`，而 `StringUtils.unwrap("#A", '#')` 得到 `#A`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.unwrap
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
        show(StringUtils.unwrap("a", "a"));
        show(StringUtils.unwrap("#A", '#'));
        show(StringUtils.unwrap("abc", ""));
        show(StringUtils.unwrap("ax", "a"));
    }
}
```

## 逐行核对返回值

```text
[a]
[#A]
[abc]
[ax]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.unwrap("a", "a")` 改为 `StringUtils.unwrap("ax", "a")` 后，返回 `ax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [剥离两端指定字符（StringUtils.strip）](/zh/blog/java-api-stringutils-strip/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
取第一次返回的文本再运行同一规则，检查第二次是否还会改变内容。这个测试能帮助判断导入任务重试时能否复用已处理的字段。

## 思考
把 `StringUtils.unwrap` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
