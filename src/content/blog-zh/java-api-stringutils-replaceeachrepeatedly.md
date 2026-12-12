---
title: "多轮应用成组替换规则（StringUtils.replaceEachRepeatedly）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.replaceEachRepeatedly 多轮应用成组替换规则。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-10-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.replaceEachRepeatedly("aba", null, null)` 得到 `aba`，而 `StringUtils.replaceEachRepeatedly("aba", new String[]{"a"}, new String[]{""})` 得到 `b`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.replaceEachRepeatedly
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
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
        show(StringUtils.replaceEachRepeatedly("aba", null, null));
        show(StringUtils.replaceEachRepeatedly("aba", new String[]{"a"}, new String[]{""}));
        show(StringUtils.replaceEachRepeatedly("blllaan", new String[]{"llaan"}, new String[]{"laan"}));
        show(StringUtils.replaceEachRepeatedly("abaa", null, null));
    }
}
```

## 逐行核对返回值

```text
[aba]
[b]
[blaan]
[abaa]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.replaceEachRepeatedly("aba", null, null)` 改为 `StringUtils.replaceEachRepeatedly("abaa", null, null)` 后，返回 `abaa`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [取最后一个分隔符之后的文本（StringUtils.substringAfterLast）](/zh/blog/java-api-stringutils-substringafterlast/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
取第一次返回的文本再运行同一规则，检查第二次是否还会改变内容。这个测试能帮助判断导入任务重试时能否复用已处理的字段。

## 思考
把 `StringUtils.replaceEachRepeatedly` 用在自己的数据里，哪一种输入必须与 `aba` 对应的情况分开处理？
