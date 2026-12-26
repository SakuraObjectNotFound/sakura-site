---
title: "从请求地址查到价格档位，找出一次错误命中"
description: "沿原始路径、表单参数和有序价格表查出商品或数量被读错的一步。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
---
同一份价目表，有人搜不到商品，有人买够十件却没有折扣。给这两次查询发同一张测试卡，商品编码 `A+B`，三个价格档位分别从 1、10、50 件开始生效。

先不查价。把编码经由路径段、表单各传一次，核对应用收到的三个字符。表单里字面加号写成 `%2B`，所以 `A%2BB` 解码一次正好是 `A+B`。要是又当表单解了一遍，它就变成了 `A B`。下面的 C++ 实验能直接看到这一步。路径段按自己的规则处理，别把表单对加号的解释搬过去。

确认两边收到的都是 `A+B`，再把数量挨个改成 9、10、11。每次从不超过购买量的起点里挑最大的一个，结果应是 1、10、10。若看到 1、1、10，就去看那条比较式有没有漏掉相等的情形。后面的配置实验也要找“不晚于这个时刻”的记录，找到之后还得验它是否有效。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后先进入 `java-workshop-url-form` 检查加号。分页实验则在 `java-workshop-binary-search` 里。在选定目录运行 `java Demo.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-workshop-url-form"></span>

## 搜索 C++，两个加号去哪了

我在搜索框输入 `C++ & Java`。为定位丢字发生在哪一层，我让同一个值走一次表单编码和两次解码，再把空格替换成可见的下划线。

```java
var utf8 = StandardCharsets.UTF_8;
String wire = URLEncoder.encode("C++ & Java", utf8);
String once = URLDecoder.decode(wire, utf8);
String twice = URLDecoder.decode(once, utf8);
System.out.println(wire);
System.out.println(once.replace(' ', '_'));
System.out.println(twice.replace(' ', '_'));
```

**完整程序输出的第 4 至 6 行**

```text
C%2B%2B+%26+Java
C++_&_Java
C___&_Java
```

线上传输时，两个字面加号各自变成 %2B，真正的空格占用加号。第一次解码已经还原搜索词。第二次又把还原的加号解释成空格，于是 C 后面整齐地排了三个空位。

还有个隐藏的分隔符。若先对整串参数解码再按 & 拆分，词里的连接符就会制造新参数。我的接口测试同时断言参数只有一个，值与输入逐字符相同。

完整示例 · `java-workshop-url-form/Demo.java`

<span id="case-java-workshop-uri-raw"></span>

## 同样显示成两级目录，原始路径差在哪

相册里有一张图，文件名本身包含斜杠这个业务分隔符。另一张图确实放在子目录里。日志只记解码后的路径，两次请求看起来就像重放了同一条记录。

```java
for (String s : new String[]{"/x%2Fy", "/x/y", "/x%252Fy"}) {
    var u = URI.create(s);
    int segments = u.getRawPath().substring(1).split("/", -1).length;
    System.out.println(segments + " " + u.getRawPath() + " " + u.getPath());
}
```

**完整程序输出的第 4 至 6 行**

```text
1 /x%2Fy /x/y
2 /x/y /x/y
1 /x%252Fy /x%2Fy
```

前两行最后一列相同，第一列却分别是 1 和 2。第三行的百分号自己也被编码了一次，解码一次之后出现的 %2F 仍属于数据。反复解码直到看不见百分号，会把三个案例压成同一个结果。

我先按原始路径分段，再按约定解释单段内容。排查时把这三个样本从客户端送到测试服务，逐层核对路径。代理和框架可能在应用读到它之前就做过转换。

完整示例 · `java-workshop-uri-raw/Demo.java`

<span id="case-java-workshop-tree-floor"></span>

## 一条已过期的配置仍然离你最近

配置 A 在第 2 分钟生效，第 5 分钟失效。配置 B 到第 7 分钟才接班。我故意留下两分钟空档，看时间线查询会不会悄悄给 A 续期。

```java
record Rule(String name, int end) {}
var rules = new TreeMap<Integer, Rule>();
rules.put(2, new Rule("A", 5));
rules.put(7, new Rule("B", 10));
for (int t : new int[]{1, 2, 4, 5, 6, 7, 10}) {
    var e = rules.floorEntry(t);
    String value = e != null && t < e.getValue().end()
        ? e.getValue().name() : "gap";
    System.out.println(t + " " + value);
}
```

**完整程序输出的第 4 至 10 行**

```text
1 gap
2 A
4 A
5 gap
6 gap
7 B
10 gap
```

查找保证起点不晚于请求，结束时间要另外核对。第 5 分钟仍能找到 A 的起点，严格小于结束时间这一关却过不了。第 7 分钟可以立即用 B，起点包含在区间里。

这个办法假定区间互不重叠。若 A 持续到 12，而 B 在 10 结束，第 11 分钟可能要恢复 A。此时只看一个前驱就会漏掉它，应在录入时排除重叠或明确覆盖规则。

完整示例 · `java-workshop-tree-floor/Demo.java`

<span id="case-java-workshop-binary-search"></span>

## 重复时间戳会让分页跳过谁

我把游标停在时间戳 5。下一页若从“命中位置加一”开始，剩下的两个 5 到底算上一页还是下一页？先写一个求左边界的循环，再跟库函数的结果放在一起看。

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","4","9"}) {
            System.out.println(Arrays.binarySearch(new int[]{2,5,8},Integer.parseInt(s)));
        }

        int[] a = {2, 5, 5, 5, 8};
        for (int key : new int[]{4, 5, 9}) {
            int lo = 0, hi = a.length;
            while (lo < hi) {
                int m = lo + (hi - lo) / 2;
                if (a[m] < key) lo = m + 1;
                else hi = m;
            }
            System.out.println(key + " " + java.util.Arrays.binarySearch(a,key) + " " + lo);
        }
    }
}
```

```text
-1
-2
-4
4 -2 1
5 2 1
9 -6 5
```

第二行的 2 是这次运行碰到的相等元素。只要命中，库函数便完成了任务。我的循环则一直保留这样的条件：左侧被排除的值都小于目标，右侧被排除的值都大于等于目标。两端相遇时自然停在第一个 5。

把小于换成小于等于，边界就移到 4。两边界相减能数出三个重复值。分页如果允许同一秒跨页，我还会用记录编号破除并列，游标同时保存两列。

完整示例 · `java-workshop-binary-search/Demo.java`

<span id="case-java-workshop-path-normal"></span>

## 清单里的一行路径究竟相对谁

构建清单存放在 `book/pages`，图片条目写的是 `../img/a.png`。如果索引器直接拿条目当站点根目录下的路径，归并多少次都找不到预期资源。我把相同的条目放进两份清单试了一次。

```java
Path ref = Path.of("../img/a.png");
for (String dir : new String[]{"book/pages", "notes/pages"}) {
    Path base = Path.of(dir);
    Path target = base.resolve(ref).normalize();
    System.out.println(target.toString().replace('\\', '/'));
    System.out.println(base.relativize(target).equals(ref));
}
```

**完整程序输出的第 4 至 7 行**

```text
book/img/a.png
true
notes/img/a.png
true
```

两次相对路径的往返都成功，落点却完全不同。因此只用条目原文做去重键，会误删一张图片。我先取得清单所在目录，再合并相对路径，最后按归并后的项目内路径比较。

整个实验没有打开文件。这恰好限定了结论，构建时可提前查出名字冲突，至于文件是否存在或两个名字是否指向同一对象，仍需对实际文件系统做检查。

完整示例 · `java-workshop-path-normal/Demo.java`

## 参考资料

- [Java SE 17 · Arrays](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html)
- [Java SE 17 · TreeSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/TreeSet.html)
- [Java SE 17 · Path](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Path.html)
- [Java SE 17 · URI](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/URI.html)
- [Java SE 17 · URLDecoder](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/URLDecoder.html)

## 读后有感

十件没打折，我倒想再添一件试试。十一件一入篮，折扣立马回来了。商品编码里的加号总算能歇会儿，该轮到那个没写出来的等号解释解释了。

## 思考

三个订单买了 49、50、51 件，商品编码都正确，命中的档位起点依次是 10、10、50。哪一单挑错了档位？“档位起点 □ 购买件数”当中该填什么比较符？通过筛选的几个档位里，再挑哪一个？
