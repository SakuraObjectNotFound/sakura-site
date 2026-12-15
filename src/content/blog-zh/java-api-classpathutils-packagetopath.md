---
title: "把 Java 包名映射为目录（ClassPathUtils.packageToPath）"
description: "用 Apache Commons Lang 3.17.0 试一次，ClassPathUtils.packageToPath(\"a\") 得到 a，ClassPathUtils.packageToPath(\"a.b\") 得到 a/b。两条样例，够不够戳破对方法名的第一印象？"
pubDate: 2026-11-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ClassPathUtils.packageToPath("a")` 得到 `a`，而 `ClassPathUtils.packageToPath("a.b")` 得到 `a/b`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ClassPathUtils.packageToPath
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ClassPathUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ClassPathUtils.packageToPath("a"));
        show(ClassPathUtils.packageToPath("a.b"));
        show(ClassPathUtils.packageToPath("a.b.c"));
        show(ClassPathUtils.packageToPath("ax"));
    }
}
```

## 逐行核对返回值

```text
[a]
[a/b]
[a/b/c]
[ax]
```

最后一行是本站追加的对照。原调用 `ClassPathUtils.packageToPath("a")` 改为 `ClassPathUtils.packageToPath("ax")` 后，返回 `ax`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ClassPathUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ClassPathUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [从目录恢复 Java 包名（ClassPathUtils.pathToPackage）](/zh/blog/java-api-classpathutils-pathtopackage/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`ClassPathUtils.packageToPath("a")` 返回 `"a"`，长度为 1。再看 `ClassPathUtils.packageToPath("")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `ClassPathUtils.packageToPath` 用在自己的数据里，哪一种输入必须与 `a` 对应的情况分开处理？
