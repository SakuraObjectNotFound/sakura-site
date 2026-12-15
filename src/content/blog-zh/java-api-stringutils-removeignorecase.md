---
title: "忽略大小写删除匹配（StringUtils.removeIgnoreCase）"
description: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Lang 3.17.0 试一次，StringUtils.removeIgnoreCase(\"a\", \"\") 得到 a，StringUtils.removeIgnoreCase(\"queued\", \"zZ\") 得到 queued。"
pubDate: 2026-11-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.removeIgnoreCase("a", "")` 得到 `a`，而 `StringUtils.removeIgnoreCase("queued", "zZ")` 得到 `queued`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.removeIgnoreCase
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
        show(StringUtils.removeIgnoreCase("a", ""));
        show(StringUtils.removeIgnoreCase("queued", "zZ"));
        show(StringUtils.removeIgnoreCase("queued", "ue"));
        show(StringUtils.removeIgnoreCase("ax", ""));
    }
}
```

## 逐行核对返回值

```text
[a]
[queued]
[qd]
[ax]
```

最后一行是本站追加的对照。原调用 `StringUtils.removeIgnoreCase("a", "")` 改为 `StringUtils.removeIgnoreCase("ax", "")` 后，返回 `ax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [识别带普通空格的数字字段（StringUtils.isNumericSpace）](/zh/blog/java-api-stringutils-isnumericspace/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`StringUtils.removeIgnoreCase("a", "")` 返回 `"a"`，长度为 1。再看 `StringUtils.removeIgnoreCase("a", "a")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.removeIgnoreCase` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
