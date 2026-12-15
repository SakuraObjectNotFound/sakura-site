---
title: "找到两个文本开始分歧后的部分（StringUtils.difference）"
description: "轮到 null 露面，先看看哪边接住了它。用 Apache Commons Lang 3.17.0 试一次，StringUtils.difference(\"\", \"abc\") 得到 abc，StringUtils.difference(null, \"i am a robot\") 得到 i am a robot。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.difference("", "abc")` 得到 `abc`，而 `StringUtils.difference(null, "i am a robot")` 得到 `i am a robot`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.difference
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
        show(StringUtils.difference("", "abc"));
        show(StringUtils.difference(null, "i am a robot"));
        show(StringUtils.difference("i am a machine", null));
        show(StringUtils.difference("x", "abc"));
    }
}
```

## 逐行核对返回值

```text
[abc]
[i am a robot]
[i am a machine]
[abc]
```

最后一行是本站追加的对照。原调用 `StringUtils.difference("", "abc")` 改为 `StringUtils.difference("x", "abc")` 后，返回 `abc`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [映射或删除指定字符（StringUtils.replaceChars）](/zh/blog/java-api-stringutils-replacechars/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`StringUtils.difference("", "abc")` 返回 `"abc"`，长度为 3。再看 `StringUtils.difference("", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.difference` 用在自己的数据里，哪一种输入必须与 `abc` 对应的情况分开处理？
