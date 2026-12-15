---
title: "识别带普通空格的数字字段（StringUtils.isNumericSpace）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.isNumericSpace(\"\") 得到 true，StringUtils.isNumericSpace(\"_\") 得到 false。长度为零的字符串也有戏份。"
pubDate: 2026-11-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isNumericSpace("")` 得到 `true`，而 `StringUtils.isNumericSpace("_")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isNumericSpace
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
        show(StringUtils.isNumericSpace(""));
        show(StringUtils.isNumericSpace("_"));
        show(StringUtils.isNumericSpace("hkHKHik6iUGHKJgU7tUJgKJGI87GIkug"));
        show(StringUtils.isNumericSpace("x"));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[false]
[false]
```

最后一行是本站追加的对照。原调用 `StringUtils.isNumericSpace("")` 改为 `StringUtils.isNumericSpace("x")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [忽略大小写后补齐前缀（StringUtils.prependIfMissingIgnoreCase）](/zh/blog/java-api-stringutils-prependifmissingignorecase/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

把 `StringUtils.isNumericSpace` 放进 `if`，`StringUtils.isNumericSpace("")` 会进入分支，`StringUtils.isNumericSpace("é")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isNumericSpace` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
