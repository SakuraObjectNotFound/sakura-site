---
title: "多行备注末尾有几个空行"
description: "备注最后敲了几次回车，肉眼说了可不算。编辑器保存时可能带上结尾换行，导入器按行数收费前要核对边界。"
pubDate: 2026-04-21
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-04-21，本文首次发布于 2026-12-12。

编辑器保存时可能带上结尾换行，导入器按行数收费前要核对边界。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a\n","a\n\n",""}) {
            System.out.println(s.lines().count());
        }
    }
}
```

## 核对输出

```text
1
2
0
```

## 最后一次按回车，会多存一条备注吗

一位编辑说文本框里有三行，预览却只显示两行。我用空方括号标出没有内容的位置，分别数逻辑行和分隔符切出的槽位。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"x\r\n", "x\r\n\r\n", "", "\n"}) {
    String marked = s.lines().map(x -> "[" + x + "]")
        .collect(java.util.stream.Collectors.joining());
    System.out.println(s.lines().count() + "/" + s.split("\\R", -1).length
        + " <" + marked + ">");
}
```

**新增输出**

```text
1/2 <[x]>
2/3 <[x][]>
0/1 <>
1/2 <[]>
```

第二个回车换行对结束了一条空行。末尾那处可继续输入的光标位置却没有再贡献一条逻辑行。空字符串更能看出区别，行流没有元素，保留尾部空值的分割结果仍有一个槽。

我让预览器按行展示，同时把原始换行保留给导出。若产品还接收 Unicode 行分隔符，另加一组样本，正则 `\\R` 所识别的换行范围更广。

## 资料与延伸阅读

- [Java SE 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [保留导入行末尾的空列](/zh/blog/java-workshop-csv-tail/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [用固定地区生成协议键](/zh/blog/java-workshop-locale-key/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

把视觉上的末尾光标算成记录，会让导入预览多出一条。

## 思考

把行尾的换行符换成回车加换行，第二个例子的行数会改变吗？
