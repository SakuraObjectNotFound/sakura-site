---
title: "将单词首字母改成小写（WordUtils.uncapitalize）"
description: "用 Apache Commons Text 1.13.0 试一次，WordUtils.uncapitalize(\"i\") 得到 i，WordUtils.uncapitalize(\"  \") 得到 \"  \"。先遮住等号右边，考考肌肉记忆。"
pubDate: 2026-06-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`WordUtils.uncapitalize("i")` 得到 `i`，而 `WordUtils.uncapitalize("  ")` 得到 `"  "`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 WordUtils.uncapitalize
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
        show(WordUtils.uncapitalize("i"));
        show(WordUtils.uncapitalize("  "));
        show(WordUtils.uncapitalize("i am here 123"));
        show(WordUtils.uncapitalize("ix"));
    }
}
```

## 逐行核对返回值

```text
[i]
[  ]
[i am here 123]
[ix]
```

最后一行是本站追加的对照。原调用 `WordUtils.uncapitalize("i")` 改为 `WordUtils.uncapitalize("ix")` 后，返回 `ix`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [限宽显示长文本（WordUtils.abbreviate）](/zh/blog/java-api-wordutils-abbreviate/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`WordUtils.uncapitalize("  ")` 返回 `"  "`，长度为 2。再看 `WordUtils.uncapitalize(" ")`，结果是 `" "`，长度为 1。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `WordUtils.uncapitalize` 用在自己的数据里，哪一种输入必须与 `i` 对应的情况分开处理？
