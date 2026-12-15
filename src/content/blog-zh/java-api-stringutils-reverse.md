---
title: "反转文本的方向（StringUtils.reverse）"
description: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.reverse(\"backwards\") 得到 sdrawkcab，StringUtils.reverse(\"\") 得到 \"\"。"
pubDate: 2026-04-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.reverse("backwards")` 得到 `sdrawkcab`，而 `StringUtils.reverse("")` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.reverse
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
        show(StringUtils.reverse("backwards"));
        show(StringUtils.reverse(""));
        show(StringUtils.reverse(null));
        show(StringUtils.reverse("backwardsx"));
    }
}
```

## 逐行核对返回值

```text
[sdrawkcab]
[]
[null]
[xsdrawkcab]
```

最后一行是本站追加的对照。原调用 `StringUtils.reverse("backwards")` 改为 `StringUtils.reverse("backwardsx")` 后，返回 `xsdrawkcab`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [计算可空文本的长度（StringUtils.length）](/zh/blog/java-api-stringutils-length/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`StringUtils.reverse("")` 返回 `""`，长度为 0。再看 `StringUtils.reverse(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.reverse` 用在自己的数据里，哪一种输入必须与 `sdrawkcab` 对应的情况分开处理？
