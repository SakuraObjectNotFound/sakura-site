---
title: "去除字符重音（StringUtils.stripAccents）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.stripAccents(\"control\") 得到 control，StringUtils.stripAccents(\"\") 得到 \"\"。"
pubDate: 2026-08-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.stripAccents("control")` 得到 `control`，而 `StringUtils.stripAccents("")` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.stripAccents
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
        show(StringUtils.stripAccents("control"));
        show(StringUtils.stripAccents(""));
        show(StringUtils.stripAccents("controlx"));
    }
}
```

## 逐行核对返回值

```text
[control]
[]
[controlx]
```

最后一行是本站追加的对照。原调用 `StringUtils.stripAccents("control")` 改为 `StringUtils.stripAccents("controlx")` 后，返回 `controlx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [提取文本中的数字字符（StringUtils.getDigits）](/zh/blog/java-api-stringutils-getdigits/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`StringUtils.stripAccents("")` 返回 `""`，长度为 0。再看 `StringUtils.stripAccents(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.stripAccents` 用在自己的数据里，哪一种输入必须与 `control` 对应的情况分开处理？
