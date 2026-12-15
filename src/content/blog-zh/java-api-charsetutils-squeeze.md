---
title: "折叠集合中连续重复的字符（CharSetUtils.squeeze）"
description: "方法只点一次名，参数轮流上场。用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.squeeze(\"hello\") 得到 hello，CharSetUtils.squeeze(\"hello\", \"el\") 得到 helo。"
pubDate: 2026-08-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharSetUtils.squeeze("hello")` 得到 `hello`，而 `CharSetUtils.squeeze("hello", "el")` 得到 `helo`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharSetUtils.squeeze
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharSetUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharSetUtils.squeeze("hello"));
        show(CharSetUtils.squeeze("hello", "el"));
        show(CharSetUtils.squeeze("helloo", "l"));
        show(CharSetUtils.squeeze("hellox"));
    }
}
```

## 逐行核对返回值

```text
[hello]
[helo]
[heloo]
[hellox]
```

最后一行是本站追加的对照。原调用 `CharSetUtils.squeeze("hello")` 改为 `CharSetUtils.squeeze("hellox")` 后，返回 `hellox`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [查找任意一个候选字符或文本（CharSetUtils.containsAny）](/zh/blog/java-api-charsetutils-containsany/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`CharSetUtils.squeeze("hello", "el")` 返回 `"helo"`，长度为 4。再看 `CharSetUtils.squeeze("", "el")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `CharSetUtils.squeeze` 用在自己的数据里，哪一种输入必须与 `hello` 对应的情况分开处理？
