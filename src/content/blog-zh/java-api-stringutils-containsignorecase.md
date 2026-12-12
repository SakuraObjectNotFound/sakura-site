---
title: "忽略大小写查找子串（StringUtils.containsIgnoreCase）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.containsIgnoreCase 忽略大小写查找子串。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-08-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-08-13，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.containsIgnoreCase("", "")` 得到 `true`，而 `StringUtils.containsIgnoreCase("", "a")` 得到 `false`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.containsIgnoreCase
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
        show(StringUtils.containsIgnoreCase("", ""));
        show(StringUtils.containsIgnoreCase("", "a"));
        show(StringUtils.containsIgnoreCase("a", "ABC"));
        show(StringUtils.containsIgnoreCase("x", ""));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[false]
[true]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.containsIgnoreCase("", "")` 改为 `StringUtils.containsIgnoreCase("x", "")` 后，返回 `true`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [去除字符重音（StringUtils.stripAccents）](/zh/blog/java-api-stringutils-stripaccents/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `StringUtils.containsIgnoreCase` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？
