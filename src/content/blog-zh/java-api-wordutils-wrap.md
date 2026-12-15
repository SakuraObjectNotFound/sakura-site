---
title: "包裹文本或按宽度换行（WordUtils.wrap）"
description: "用 Apache Commons Text 1.13.0 试一次，WordUtils.wrap(\"\", 20) 得到 \"\"，WordUtils.wrap(null, -1) 得到 null。看到 null 就绕道？工具类倒可以先试两次。"
pubDate: 2026-09-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`WordUtils.wrap("", 20)` 得到 `""`，而 `WordUtils.wrap(null, -1)` 得到 `null`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 WordUtils.wrap
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.WordUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(WordUtils.wrap("", 20));
        show(WordUtils.wrap(null, -1));
        show(WordUtils.wrap(null, -1, null, false));
        show(WordUtils.wrap("x", 20));
    }
}
```

## 逐行核对返回值

```text
[]
[null]
[null]
[x]
```

最后一行是本站追加的对照。原调用 `WordUtils.wrap("", 20)` 改为 `WordUtils.wrap("x", 20)` 后，返回 `x`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [互换大小写（WordUtils.swapCase）](/zh/blog/java-api-wordutils-swapcase/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

`WordUtils.wrap("x", 20)` 返回 `"x"`，长度为 1。再看 `WordUtils.wrap(" ", 20)`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `WordUtils.wrap` 用在自己的数据里，哪一种输入必须与 `""` 对应的情况分开处理？
