---
title: "反转文本的方向（StringUtils.reverse）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.reverse 反转文本的方向。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-04-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-04-14，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.reverse("backwards")` 得到 `sdrawkcab`，而 `StringUtils.reverse("")` 得到 `""`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.reverse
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
        show(StringUtils.reverse("backwards"));
        show(StringUtils.reverse(""));
        show(StringUtils.reverse(null));
        show(StringUtils.reverse("backwardsx"));
    }
}
```

## 逐行核对返回值

```text
[sdrawkcab]
[]
[null]
[xsdrawkcab]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.reverse("backwards")` 改为 `StringUtils.reverse("backwardsx")` 后，返回 `xsdrawkcab`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [计算可空文本的长度（StringUtils.length）](/zh/blog/java-api-stringutils-length/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
将这些调用放到真正读写该值的边界，连同预期返回值一起保留。升级依赖时用相同输入再跑一次，就能定位是哪一步改变了行为。

## 思考
把 `StringUtils.reverse` 用在自己的数据里，哪一种输入必须与 `sdrawkcab` 对应的情况分开处理？
