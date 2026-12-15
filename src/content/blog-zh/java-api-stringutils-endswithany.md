---
title: "检查多个候选后缀（StringUtils.endsWithAny）"
description: "null 也来参加测试了，给它留个座。用 Apache Commons Lang 3.17.0 试一次，StringUtils.endsWithAny(\"abcXYZ\", \"\") 得到 true，StringUtils.endsWithAny(\"abcXYZ\", (CharSequence[]) null) 得到 false。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.endsWithAny("abcXYZ", "")` 得到 `true`，而 `StringUtils.endsWithAny("abcXYZ", (CharSequence[]) null)` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.endsWithAny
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
        show(StringUtils.endsWithAny("abcXYZ", ""));
        show(StringUtils.endsWithAny("abcXYZ", (CharSequence[]) null));
        show(StringUtils.endsWithAny("abcXYZ", "def", "XYZ"));
        show(StringUtils.endsWithAny("abcXYZx", ""));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[true]
[true]
```

最后一行是本站追加的对照。原调用 `StringUtils.endsWithAny("abcXYZ", "")` 改为 `StringUtils.endsWithAny("abcXYZx", "")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsStartsEndsWithTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsStartsEndsWithTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [忽略大小写后按需补齐后缀（StringUtils.appendIfMissingIgnoreCase）](/zh/blog/java-api-stringutils-appendifmissingignorecase/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

一个空后缀也算一个候选项，`"abcXYZ"` 能匹配它。把整个候选数组传成 `(CharSequence[]) null`，方法连一个后缀也找不到。读配置时，把没有配置的值拆成 `[""]`，就可能放行所有非空引用的字符串。

## 思考

若配置栏里只有一个逗号，解析后得到两个空后缀，校验器会接受哪些文件名？你会在哪一步清理空项？
