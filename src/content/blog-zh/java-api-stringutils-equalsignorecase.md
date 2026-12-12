---
title: "忽略大小写比较文本（StringUtils.equalsIgnoreCase）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.equalsIgnoreCase 忽略大小写比较文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-06-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.equalsIgnoreCase("", "")` 得到 `true`，而 `StringUtils.equalsIgnoreCase("abcd", "abcd ")` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.equalsIgnoreCase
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
        show(StringUtils.equalsIgnoreCase("", ""));
        show(StringUtils.equalsIgnoreCase("abcd", "abcd "));
        show(StringUtils.equalsIgnoreCase(null, null));
        show(StringUtils.equalsIgnoreCase("x", ""));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[true]
[false]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.equalsIgnoreCase("", "")` 改为 `StringUtils.equalsIgnoreCase("x", "")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [删除两端可裁剪字符（StringUtils.trim）](/zh/blog/java-api-stringutils-trim/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `StringUtils.equalsIgnoreCase` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
