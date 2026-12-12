---
title: "将文本转换为大写（StringUtils.upperCase）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.upperCase 将文本转换为大写。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-06-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-06-11，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.upperCase("fOo test THING")` 得到 `FOO TEST THING`，而 `StringUtils.upperCase("")` 得到 `""`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.upperCase
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
        show(StringUtils.upperCase("fOo test THING"));
        show(StringUtils.upperCase(""));
        show(StringUtils.upperCase(null));
        show(StringUtils.upperCase("fOo test THINGx"));
    }
}
```

## 逐行核对返回值

```text
[FOO TEST THING]
[]
[null]
[FOO TEST THINGX]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.upperCase("fOo test THING")` 改为 `StringUtils.upperCase("fOo test THINGx")` 后，返回 `FOO TEST THINGX`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [组合多个字段为单个文本（StringUtils.join）](/zh/blog/java-api-stringutils-join/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `StringUtils.upperCase` 用在自己的数据里，哪一种输入必须与 `FOO TEST THING` 对应的情况分开处理？
