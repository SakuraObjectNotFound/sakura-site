---
title: "删除集合内的字符（CharSetUtils.delete）"
description: "猜完再跑，Java 会给几分？用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.delete(\"hello\") 得到 hello，CharSetUtils.delete(\"hello\", \"l\") 得到 heo。"
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`CharSetUtils.delete("hello")` 得到 `hello`，而 `CharSetUtils.delete("hello", "l")` 得到 `heo`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CharSetUtils.delete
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
        show(CharSetUtils.delete("hello"));
        show(CharSetUtils.delete("hello", "l"));
        show(CharSetUtils.delete("hello", "el"));
        show(CharSetUtils.delete("hellox"));
    }
}
```

## 逐行核对返回值

```text
[hello]
[heo]
[ho]
[hellox]
```

最后一行是本站追加的对照。原调用 `CharSetUtils.delete("hello")` 改为 `CharSetUtils.delete("hellox")` 后，返回 `hellox`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只保留集合内的字符（CharSetUtils.keep）](/zh/blog/java-api-charsetutils-keep/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`CharSetUtils.delete("hello", "l")` 返回 `"heo"`，长度为 3。再看 `CharSetUtils.delete("", "l")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `CharSetUtils.delete` 用在自己的数据里，哪一种输入必须与 `hello` 对应的情况分开处理？
