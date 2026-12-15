---
title: "环形移动字符串（StringUtils.rotate）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.rotate(\"abcdefg\", 9) 得到 fgabcde，StringUtils.rotate(\"abcdefg\", 0) 得到 abcdefg。两个调用放到一起，比背签名管用。"
pubDate: 2026-10-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.rotate("abcdefg", 9)` 得到 `fgabcde`，而 `StringUtils.rotate("abcdefg", 0)` 得到 `abcdefg`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.rotate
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
        show(StringUtils.rotate("abcdefg", 9));
        show(StringUtils.rotate("abcdefg", 0));
        show(StringUtils.rotate("abcdefg", 17));
        show(StringUtils.rotate("abcdefgx", 9));
    }
}
```

## 逐行核对返回值

```text
[fgabcde]
[abcdefg]
[efgabcd]
[xabcdefg]
```

最后一行是本站追加的对照。原调用 `StringUtils.rotate("abcdefg", 9)` 改为 `StringUtils.rotate("abcdefgx", 9)` 后，返回 `xabcdefg`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [取第一个分隔符之后的文本（StringUtils.substringAfter）](/zh/blog/java-api-stringutils-substringafter/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`StringUtils.rotate("abcdefg", 9)` 返回 `"fgabcde"`，长度为 7。再看 `StringUtils.rotate("", 9)`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.rotate` 用在自己的数据里，哪一种输入必须与 `fgabcde` 对应的情况分开处理？
