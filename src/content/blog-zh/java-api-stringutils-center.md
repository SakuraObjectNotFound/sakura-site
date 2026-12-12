---
title: "为居中文本补齐宽度（StringUtils.center）"
description: "用 Apache Commons Lang 3.17.0 的 StringUtils.center 为居中文本补齐宽度。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-04-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

资料归档日为 2026-04-24，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.center("", 4)` 得到 `"    "`，而 `StringUtils.center("a", 5)` 得到 `"  a  "`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.center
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
        show(StringUtils.center("", 4));
        show(StringUtils.center("a", 5));
        show(StringUtils.center("a", 4));
        show(StringUtils.center("x", 4));
    }
}
```

## 逐行核对返回值

```text
[    ]
[  a  ]
[ a  ]
[ x  ]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.center("", 4)` 改为 `StringUtils.center("x", 4)` 后，返回 `" x  "`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [判断一组字段是否全部空白（StringUtils.isAllBlank）](/zh/blog/java-api-stringutils-isallblank/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
将这些调用放到真正读写该值的边界，连同预期返回值一起保留。升级依赖时用相同输入再跑一次，就能定位是哪一步改变了行为。

## 思考
把 `StringUtils.center` 用在自己的数据里，哪一种输入必须与 `"    "` 对应的情况分开处理？
