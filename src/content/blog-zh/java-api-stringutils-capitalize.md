---
title: "把首字符改为大写（StringUtils.capitalize）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.capitalize(\"x\") 得到 X，StringUtils.capitalize(\"cAt\") 得到 CAt。升级那天，把这份小抄翻出来。"
pubDate: 2026-09-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.capitalize("x")` 得到 `X`，而 `StringUtils.capitalize("cAt")` 得到 `CAt`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.capitalize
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
        show(StringUtils.capitalize("x"));
        show(StringUtils.capitalize("cAt"));
        show(StringUtils.capitalize("cat"));
        show(StringUtils.capitalize("xx"));
    }
}
```

## 逐行核对返回值

```text
[X]
[CAt]
[Cat]
[Xx]
```

最后一行是本站追加的对照。原调用 `StringUtils.capitalize("x")` 改为 `StringUtils.capitalize("xx")` 后，返回 `Xx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [验证全小写字段（StringUtils.isAllLowerCase）](/zh/blog/java-api-stringutils-isalllowercase/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

`StringUtils.capitalize("x")` 返回 `"X"`，长度为 1。再看 `StringUtils.capitalize("")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.capitalize` 用在自己的数据里，哪一种输入必须与 `X` 对应的情况分开处理？
