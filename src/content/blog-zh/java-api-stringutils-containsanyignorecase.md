---
title: "忽略大小写匹配多项候选（StringUtils.containsAnyIgnoreCase）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.containsAnyIgnoreCase 忽略大小写匹配多项候选。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-03-07，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.containsAnyIgnoreCase("", new String[0])` 得到 `false`，而 `StringUtils.containsAnyIgnoreCase("abc", "d", "abc")` 得到 `true`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.containsAnyIgnoreCase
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
        show(StringUtils.containsAnyIgnoreCase("", new String[0]));
        show(StringUtils.containsAnyIgnoreCase("abc", "d", "abc"));
        show(StringUtils.containsAnyIgnoreCase("hello, goodbye", new String[] { "Hello", "Goodbye" }));
        show(StringUtils.containsAnyIgnoreCase("x", new String[0]));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[false]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.containsAnyIgnoreCase("", new String[0])` 改为 `StringUtils.containsAnyIgnoreCase("x", new String[0])` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [定位首个超出字符集的位置（StringUtils.indexOfAnyBut）](/zh/blog/java-api-stringutils-indexofanybut/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `StringUtils.containsAnyIgnoreCase` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
