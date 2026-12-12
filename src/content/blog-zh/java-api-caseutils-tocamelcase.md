---
title: "从分词字段生成驼峰名称（CaseUtils.toCamelCase）"
description: "用 Apache Commons Text 1.13.0 的 CaseUtils.toCamelCase 从分词字段生成驼峰名称。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-01-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

资料归档日为 2026-01-11，本文首次发布于 2026-12-12。

先观察前两次调用。`CaseUtils.toCamelCase("tocamelcase", true)` 得到 `Tocamelcase`，而 `CaseUtils.toCamelCase("tocamelcase", false)` 得到 `tocamelcase`。这对输入可以作为升级库时最小的一组检查。

## 运行 CaseUtils.toCamelCase
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.CaseUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CaseUtils.toCamelCase("tocamelcase", true));
        show(CaseUtils.toCamelCase("tocamelcase", false));
        show(CaseUtils.toCamelCase("TO CAMEL CASE", true, null));
        show(CaseUtils.toCamelCase("tocamelcasex", true));
    }
}
```

## 逐行核对返回值

```text
[Tocamelcase]
[tocamelcase]
[ToCamelCase]
[Tocamelcasex]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `CaseUtils.toCamelCase("tocamelcase", true)` 改为 `CaseUtils.toCamelCase("tocamelcasex", true)` 后，返回 `Tocamelcasex`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · CaseUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/CaseUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `CaseUtils.toCamelCase` 用在自己的数据里，哪一种输入必须与 `Tocamelcase` 对应的情况分开处理？
