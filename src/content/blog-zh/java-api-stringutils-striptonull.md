---
title: "清理后将空结果归为空引用（StringUtils.stripToNull）"
description: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Lang 3.17.0 试一次，StringUtils.stripToNull(\"  ab c  \") 得到 ab c，StringUtils.stripToNull(\"\") 得到 null。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.stripToNull("  ab c  ")` 得到 `ab c`，而 `StringUtils.stripToNull("")` 得到 `null`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.stripToNull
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
        show(StringUtils.stripToNull("  ab c  "));
        show(StringUtils.stripToNull(""));
        show(StringUtils.stripToNull("        "));
        show(StringUtils.stripToNull("  ab c  x"));
    }
}
```

## 逐行核对返回值

```text
[ab c]
[null]
[null]
[ab c  x]
```

最后一行是本站追加的对照。原调用 `StringUtils.stripToNull("  ab c  ")` 改为 `StringUtils.stripToNull("  ab c  x")` 后，返回 `ab c  x`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [忽略大小写匹配后缀（StringUtils.endsWithIgnoreCase）](/zh/blog/java-api-stringutils-endswithignorecase/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

我会为 `StringUtils.stripToNull("")` 和 `StringUtils.stripToNull("é")` 分别保留断言。前者返回 `null`，后者返回 `"é"`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `StringUtils.stripToNull` 究竟返回了什么。

## 思考

把 `StringUtils.stripToNull` 用在自己的数据里，哪一种输入必须与 `ab c` 对应的情况分开处理？
