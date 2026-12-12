---
title: "把首字符改为大写（WordUtils.capitalize）"
description: "用 Apache Commons Text 1.13.0 的 WordUtils.capitalize 把首字符改为大写。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-01-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

资料归档日为 2026-01-09，本文首次发布于 2026-12-12。

先观察前两次调用。`WordUtils.capitalize("I")` 得到 `I`，而 `WordUtils.capitalize("  ")` 得到 `"  "`。这对输入可以作为升级库时最小的一组检查。

## 运行 WordUtils.capitalize
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.WordUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(WordUtils.capitalize("I"));
        show(WordUtils.capitalize("  "));
        show(WordUtils.capitalize("i am HERE 123"));
        show(WordUtils.capitalize("Ix"));
    }
}
```

## 逐行核对返回值

```text
[I]
[  ]
[I Am HERE 123]
[Ix]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `WordUtils.capitalize("I")` 改为 `WordUtils.capitalize("Ix")` 后，返回 `Ix`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `WordUtils.capitalize` 用在自己的数据里，哪一种输入必须与 `I` 对应的情况分开处理？
