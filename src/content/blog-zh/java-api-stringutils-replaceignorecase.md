---
title: "忽略大小写替换字面内容（StringUtils.replaceIgnoreCase）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.replaceIgnoreCase 忽略大小写替换字面内容。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-08-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.replaceIgnoreCase("FOO", "", "any")` 得到 `FOO`，而 `StringUtils.replaceIgnoreCase("", null, null)` 得到 `""`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.replaceIgnoreCase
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
        show(StringUtils.replaceIgnoreCase("FOO", "", "any"));
        show(StringUtils.replaceIgnoreCase("", null, null));
        show(StringUtils.replaceIgnoreCase(null, null, null));
        show(StringUtils.replaceIgnoreCase("FOOx", "", "any"));
    }
}
```

## 逐行核对返回值

```text
[FOO]
[]
[null]
[FOOx]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.replaceIgnoreCase("FOO", "", "any")` 改为 `StringUtils.replaceIgnoreCase("FOOx", "", "any")` 后，返回 `FOOx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [去掉成对的包裹标记（StringUtils.unwrap）](/zh/blog/java-api-stringutils-unwrap/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `StringUtils.replaceIgnoreCase` 用在自己的数据里，哪一种输入必须与 `FOO` 对应的情况分开处理？
