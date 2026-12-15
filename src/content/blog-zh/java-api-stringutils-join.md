---
title: "组合多个字段为单个文本（StringUtils.join）"
description: "轮到 null 露面，先看看哪边接住了它。用 Apache Commons Lang 3.17.0 试一次，StringUtils.join(null, \"\", \"a\") 得到 a，StringUtils.join(\"a\", \"b\", \"c\") 得到 abc。"
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.join(null, "", "a")` 得到 `a`，而 `StringUtils.join("a", "b", "c")` 得到 `abc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.join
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
        show(StringUtils.join(null, "", "a"));
        show(StringUtils.join("a", "b", "c"));
        show(StringUtils.join((Object[]) null));
        show(StringUtils.join(null, "x", "a"));
    }
}
```

## 逐行核对返回值

```text
[a]
[abc]
[null]
[xa]
```

最后一行是本站追加的对照。原调用 `StringUtils.join(null, "", "a")` 改为 `StringUtils.join(null, "x", "a")` 后，返回 `xa`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [判断全部字符是否为字母（StringUtils.isAlpha）](/zh/blog/java-api-stringutils-isalpha/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

第一行传了三个元素，首项是 `null`，拼完还剩 `"a"`。第三行传入的整个数组都是空引用，结果也为 `null`。写调用代码时把数组类型标出来，读者才看得出这里究竟传了几个参数。

## 思考

把第三行换成 `StringUtils.join(new Object[]{null})`，你预计会收到空字符串还是空引用？
