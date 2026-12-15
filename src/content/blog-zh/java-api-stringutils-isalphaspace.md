---
title: "允许名称含字母和空格（StringUtils.isAlphaSpace）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAlphaSpace(\"\") 得到 true，StringUtils.isAlphaSpace(\"1\") 得到 false。"
pubDate: 2026-07-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isAlphaSpace("")` 得到 `true`，而 `StringUtils.isAlphaSpace("1")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isAlphaSpace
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
        show(StringUtils.isAlphaSpace(""));
        show(StringUtils.isAlphaSpace("1"));
        show(StringUtils.isAlphaSpace("hkHKHik6iUGHKJgU7tUJgKJGI87GIkug"));
        show(StringUtils.isAlphaSpace("x"));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[false]
[true]
```

最后一行是本站追加的对照。原调用 `StringUtils.isAlphaSpace("")` 改为 `StringUtils.isAlphaSpace("x")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [替换字面匹配的文本（StringUtils.replace）](/zh/blog/java-api-stringutils-replace/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

把 `StringUtils.isAlphaSpace` 放进 `if`，`StringUtils.isAlphaSpace("")` 会进入分支，`StringUtils.isAlphaSpace("0")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isAlphaSpace` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
