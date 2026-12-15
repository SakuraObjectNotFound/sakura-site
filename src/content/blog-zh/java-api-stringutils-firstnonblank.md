---
title: "选择第一个有可见内容的字段（StringUtils.firstNonBlank）"
description: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，StringUtils.firstNonBlank(\"abc\") 得到 abc，StringUtils.firstNonBlank(null, \"a\") 得到 a。"
pubDate: 2026-01-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.firstNonBlank("abc")` 得到 `abc`，而 `StringUtils.firstNonBlank(null, "a")` 得到 `a`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.firstNonBlank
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
        show(StringUtils.firstNonBlank("abc"));
        show(StringUtils.firstNonBlank(null, "a"));
        show(StringUtils.firstNonBlank(null, "zz"));
        show(StringUtils.firstNonBlank("abca"));
    }
}
```

## 逐行核对返回值

```text
[abc]
[a]
[zz]
[abca]
```

最后一行是本站追加的对照。原调用 `StringUtils.firstNonBlank("abc")` 改为 `StringUtils.firstNonBlank("abca")` 后，返回 `abca`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [去除全部正则匹配（StringUtils.removeAll）](/zh/blog/java-api-stringutils-removeall/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

我会为 `StringUtils.firstNonBlank(null, "a")` 和 `StringUtils.firstNonBlank(null, "")` 分别保留断言。前者返回 `"a"`，后者返回 `null`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `StringUtils.firstNonBlank` 究竟返回了什么。

## 思考

把 `StringUtils.firstNonBlank` 用在自己的数据里，哪一种输入必须与 `abc` 对应的情况分开处理？
