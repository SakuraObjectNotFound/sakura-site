---
title: "从多词名称提取首字母（WordUtils.initials）"
description: "用 Apache Commons Text 1.13.0 的 WordUtils.initials 从多词名称提取首字母。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-11-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`WordUtils.initials("i")` 得到 `i`，而 `WordUtils.initials("I")` 得到 `I`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 WordUtils.initials
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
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
        show(WordUtils.initials("i"));
        show(WordUtils.initials("I"));
        show(WordUtils.initials("Ben J.Lee"));
        show(WordUtils.initials("ix"));
    }
}
```

## 逐行核对返回值

```text
[i]
[I]
[BJ]
[i]
```
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `WordUtils.initials("i")` 改为 `WordUtils.initials("ix")` 后，返回 `i`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [包裹文本或按宽度换行（WordUtils.wrap）](/zh/blog/java-api-wordutils-wrap/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `WordUtils.initials` 用在自己的数据里，哪一种输入必须与 `i` 对应的情况分开处理？
