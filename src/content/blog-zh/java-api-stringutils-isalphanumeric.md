---
title: "判断字母数字混合字段（StringUtils.isAlphanumeric）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.isAlphanumeric 判断字母数字混合字段。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-10-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.isAlphanumeric("")` 得到 `false`，而 `StringUtils.isAlphanumeric("a")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.isAlphanumeric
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
        show(StringUtils.isAlphanumeric(""));
        show(StringUtils.isAlphanumeric("a"));
        show(StringUtils.isAlphanumeric("hkHKHik6iUGHKJgU7tUJgKJGI87GIkug"));
        show(StringUtils.isAlphanumeric("x"));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[true]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.isAlphanumeric("")` 改为 `StringUtils.isAlphanumeric("x")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [检查输入是否全为数字字符（StringUtils.isNumeric）](/zh/blog/java-api-stringutils-isnumeric/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `StringUtils.isAlphanumeric` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
