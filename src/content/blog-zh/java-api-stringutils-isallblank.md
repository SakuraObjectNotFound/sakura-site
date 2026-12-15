---
title: "判断一组字段是否全部空白（StringUtils.isAllBlank）"
description: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAllBlank(null, \"a\") 得到 false，StringUtils.isAllBlank(null, \" \") 得到 true。"
pubDate: 2026-04-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isAllBlank(null, "a")` 得到 `false`，而 `StringUtils.isAllBlank(null, " ")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isAllBlank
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
        show(StringUtils.isAllBlank(null, "a"));
        show(StringUtils.isAllBlank(null, " "));
        show(StringUtils.isAllBlank("  bob  ", null));
        show(StringUtils.isAllBlank(null, "ax"));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
[false]
```

最后一行是本站追加的对照。原调用 `StringUtils.isAllBlank(null, "a")` 改为 `StringUtils.isAllBlank(null, "ax")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [从末端计数匹配位置（StringUtils.lastOrdinalIndexOf）](/zh/blog/java-api-stringutils-lastordinalindexof/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

把 `StringUtils.isAllBlank` 放进 `if`，`StringUtils.isAllBlank(null, "")` 会进入分支，`StringUtils.isAllBlank(null, "a")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `StringUtils.isAllBlank` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
