---
title: "按需补齐后缀（StringUtils.appendIfMissing）"
description: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.appendIfMissing(\"\", \"xyz\") 得到 xyz，StringUtils.appendIfMissing(\"abc\", null) 得到 abc。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.appendIfMissing("", "xyz")` 得到 `xyz`，而 `StringUtils.appendIfMissing("abc", null)` 得到 `abc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.appendIfMissing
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
        show(StringUtils.appendIfMissing("", "xyz"));
        show(StringUtils.appendIfMissing("abc", null));
        show(StringUtils.appendIfMissing("abc", "xyz"));
        show(StringUtils.appendIfMissing("x", "xyz"));
    }
}
```

## 逐行核对返回值

```text
[xyz]
[abc]
[abcxyz]
[xxyz]
```

最后一行是本站追加的对照。原调用 `StringUtils.appendIfMissing("", "xyz")` 改为 `StringUtils.appendIfMissing("x", "xyz")` 后，返回 `xxyz`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [映射或删除指定字符（StringUtils.replaceChars）](/zh/blog/java-api-stringutils-replacechars/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`StringUtils.appendIfMissing("", "xyz")` 返回 `"xyz"`，长度为 3。再看 `StringUtils.appendIfMissing("", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.appendIfMissing` 用在自己的数据里，哪一种输入必须与 `xyz` 对应的情况分开处理？
