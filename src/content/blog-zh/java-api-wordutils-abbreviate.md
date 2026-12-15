---
title: "限宽显示长文本（WordUtils.abbreviate）"
description: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Text 1.13.0 试一次，WordUtils.abbreviate(\"0123456789\", 0, 5, \"\") 得到 01234，WordUtils.abbreviate(\"0123456789\", 0, -1, \"\") 得到 0123456789。"
pubDate: 2026-02-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`WordUtils.abbreviate("0123456789", 0, 5, "")` 得到 `01234`，而 `WordUtils.abbreviate("0123456789", 0, -1, "")` 得到 `0123456789`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 WordUtils.abbreviate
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
        show(WordUtils.abbreviate("0123456789", 0, 5, ""));
        show(WordUtils.abbreviate("0123456789", 0, -1, ""));
        show(WordUtils.abbreviate("012 3456789", 2, 5, ""));
        show(WordUtils.abbreviate("123456790", 0, 5, ""));
    }
}
```

## 逐行核对返回值

```text
[01234]
[0123456789]
[012]
[12345]
```

最后一行是本站追加的对照。原调用 `WordUtils.abbreviate("0123456789", 0, 5, "")` 改为 `WordUtils.abbreviate("123456790", 0, 5, "")` 后，返回 `12345`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [把首字符改为大写（WordUtils.capitalize）](/zh/blog/java-api-wordutils-capitalize/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

我把 `WordUtils.abbreviate("0123456789", 0, 5, "")` 的结果 `"01234"` 和 `WordUtils.abbreviate("0123456789", 0, -1, "")` 的结果 `"0123456789"` 并排写下。两串文本从第 6 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `WordUtils.abbreviate` 用在自己的数据里，哪一种输入必须与 `01234` 对应的情况分开处理？
