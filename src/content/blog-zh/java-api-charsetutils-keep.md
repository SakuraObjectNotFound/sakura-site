---
title: "只保留集合内的字符（CharSetUtils.keep）"
description: "升级那天，把这份小抄翻出来。用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.keep(\"----\", \"-\") 得到 ----，CharSetUtils.keep(\"hello\", \"l\") 得到 ll。"
pubDate: 2026-03-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharSetUtils.keep("----", "-")` 得到 `----`，而 `CharSetUtils.keep("hello", "l")` 得到 `ll`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharSetUtils.keep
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

最后一行是本站追加的对照。原调用 `CharSetUtils.keep("----", "-")` 改为 `CharSetUtils.keep("----x", "-")` 后，返回 `----`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

`CharSetUtils.keep("----", "-")` 返回 `"----"`，长度为 4。再看 `CharSetUtils.keep("----", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `CharSetUtils.keep` 用在自己的数据里，哪一种输入必须与 `----` 对应的情况分开处理？
