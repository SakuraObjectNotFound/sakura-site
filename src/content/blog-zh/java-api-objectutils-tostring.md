---
title: "将值转为文本（ObjectUtils.toString）"
description: "这组调用有位特殊嘉宾，名字就叫 null。用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.toString(Boolean.TRUE) 得到 true，ObjectUtils.toString(null) 得到 \"\"。"
pubDate: 2026-07-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ObjectUtils.toString(Boolean.TRUE)` 得到 `true`，而 `ObjectUtils.toString(null)` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ObjectUtils.toString
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ObjectUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ObjectUtils.toString(Boolean.TRUE));
        show(ObjectUtils.toString(null));
    }
}
```

## 逐行核对返回值

```text
[true]
[]
```

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [从可排序输入取中间值（ObjectUtils.median）](/zh/blog/java-api-objectutils-median/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

`ObjectUtils.toString(Boolean.TRUE)` 返回 `"true"`，长度为 4。再看 `ObjectUtils.toString(null)`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `ObjectUtils.toString` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
