---
title: "仅给缺少边界的文本加包裹（StringUtils.wrapIfMissing）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.wrapIfMissing(\"x\", '/') 得到 /x/，StringUtils.wrapIfMissing(\"/\", \"/\") 得到 /。给这位工具类同事做个两分钟面试。"
pubDate: 2026-07-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.wrapIfMissing("x", '/')` 得到 `/x/`，而 `StringUtils.wrapIfMissing("/", "/")` 得到 `/`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.wrapIfMissing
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
        show(StringUtils.wrapIfMissing("x", '/'));
        show(StringUtils.wrapIfMissing("/", "/"));
        show(StringUtils.wrapIfMissing("/", "ab"));
        show(StringUtils.wrapIfMissing("xx", '/'));
    }
}
```

## 逐行核对返回值

```text
[/x/]
[/]
[ab/ab]
[/xx/]
```

最后一行是本站追加的对照。原调用 `StringUtils.wrapIfMissing("x", '/')` 改为 `StringUtils.wrapIfMissing("xx", '/')` 后，返回 `/xx/`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [按需添加前缀（StringUtils.prependIfMissing）](/zh/blog/java-api-stringutils-prependifmissing/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

`StringUtils.wrapIfMissing("x", '/')` 返回 `"/x/"`，长度为 3。再看 `StringUtils.wrapIfMissing("", '/')`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.wrapIfMissing` 用在自己的数据里，哪一种输入必须与 `/x/` 对应的情况分开处理？
