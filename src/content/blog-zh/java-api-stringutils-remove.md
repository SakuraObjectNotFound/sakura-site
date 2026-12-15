---
title: "清理文本中的目标内容（StringUtils.remove）"
description: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.remove(\"a\", \"\") 得到 a，StringUtils.remove(\"queued\", 'z') 得到 queued。"
pubDate: 2026-05-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.remove("a", "")` 得到 `a`，而 `StringUtils.remove("queued", 'z')` 得到 `queued`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.remove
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
        show(StringUtils.remove("a", ""));
        show(StringUtils.remove("queued", 'z'));
        show(StringUtils.remove("queued", 'u'));
        show(StringUtils.remove("ax", ""));
    }
}
```

## 逐行核对返回值

```text
[a]
[queued]
[qeed]
[ax]
```

最后一行是本站追加的对照。原调用 `StringUtils.remove("a", "")` 改为 `StringUtils.remove("ax", "")` 后，返回 `ax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [要求各字段都有可见内容（StringUtils.isNoneBlank）](/zh/blog/java-api-stringutils-isnoneblank/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

`StringUtils.remove("a", "")` 返回 `"a"`，长度为 1。再看 `StringUtils.remove("a", "a")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.remove` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
