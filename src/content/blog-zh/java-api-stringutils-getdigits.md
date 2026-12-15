---
title: "提取文本中的数字字符（StringUtils.getDigits）"
description: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，StringUtils.getDigits(\"1000$\") 得到 1000，StringUtils.getDigits(\"(541) 754-3010\") 得到 5417543010。"
pubDate: 2026-08-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.getDigits("1000$")` 得到 `1000`，而 `StringUtils.getDigits("(541) 754-3010")` 得到 `5417543010`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.getDigits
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
        show(StringUtils.getDigits("1000$"));
        show(StringUtils.getDigits("(541) 754-3010"));
        show(StringUtils.getDigits(""));
        show(StringUtils.getDigits("1000$x"));
    }
}
```

## 逐行核对返回值

```text
[1000]
[5417543010]
[]
[1000]
```

最后一行是本站追加的对照。原调用 `StringUtils.getDigits("1000$")` 改为 `StringUtils.getDigits("1000$x")` 后，返回 `1000`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [清理跨行正则匹配（StringUtils.removePattern）](/zh/blog/java-api-stringutils-removepattern/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`StringUtils.getDigits("1000$x")` 返回 `"1000"`，长度为 4。再看 `StringUtils.getDigits("x")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.getDigits` 用在自己的数据里，哪一种输入必须与 `1000` 对应的情况分开处理？
