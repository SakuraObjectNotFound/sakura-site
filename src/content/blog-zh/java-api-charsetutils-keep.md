---
title: "只保留集合内的字符（CharSetUtils.keep）"
description: "用 Apache Commons Lang 3.17.0 的 CharSetUtils.keep 只保留集合内的字符。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-03-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharSetUtils.keep("----", "-")` 得到 `----`，而 `CharSetUtils.keep("hello", "l")` 得到 `ll`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharSetUtils.keep
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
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
        show(CharSetUtils.keep("----", "-"));
        show(CharSetUtils.keep("hello", "l"));
        show(CharSetUtils.keep("hello", "el"));
        show(CharSetUtils.keep("----x", "-"));
    }
}
```

## 逐行核对返回值

```text
[----]
[ll]
[ell]
[----]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `CharSetUtils.keep("----", "-")` 改为 `CharSetUtils.keep("----x", "-")` 后，返回 `----`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
将这些调用放到真正读写该值的边界，连同预期返回值一起保留。升级依赖时用相同输入再跑一次，就能定位是哪一步改变了行为。

## 思考
把 `CharSetUtils.keep` 用在自己的数据里，哪一种输入必须与 `----` 对应的情况分开处理？
