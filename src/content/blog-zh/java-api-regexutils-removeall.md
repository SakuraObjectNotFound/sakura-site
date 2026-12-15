---
title: "去除全部正则匹配（RegExUtils.removeAll）"
description: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Lang 3.17.0 试一次，RegExUtils.removeAll(\"any\", \"\") 得到 any，RegExUtils.removeAll(\"ABCabc123abc\", \"[a-z]\") 得到 ABC123。"
pubDate: 2026-07-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`RegExUtils.removeAll("any", "")` 得到 `any`，而 `RegExUtils.removeAll("ABCabc123abc", "[a-z]")` 得到 `ABC123`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 RegExUtils.removeAll
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.RegExUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(RegExUtils.removeAll("any", ""));
        show(RegExUtils.removeAll("ABCabc123abc", "[a-z]"));
        show(RegExUtils.removeAll(null, ""));
        show(RegExUtils.removeAll("anyx", ""));
    }
}
```

## 逐行核对返回值

```text
[any]
[ABC123]
[null]
[anyx]
```

最后一行是本站追加的对照。原调用 `RegExUtils.removeAll("any", "")` 改为 `RegExUtils.removeAll("anyx", "")` 后，返回 `anyx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [替换可跨行的正则匹配（RegExUtils.replacePattern）](/zh/blog/java-api-regexutils-replacepattern/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我会为 `RegExUtils.removeAll("any", "")` 和 `RegExUtils.removeAll(null, "")` 分别保留断言。前者返回 `"any"`，后者返回 `null`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `RegExUtils.removeAll` 究竟返回了什么。

## 思考

把 `RegExUtils.removeAll` 用在自己的数据里，哪一种输入必须与 `any` 对应的情况分开处理？
