---
category: "technology"
weight: 30
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html#using-source-file-mode-to-launch-single-file-source-code-programs"
sourceDate: "2026-12-22"
title: "把一串类型判断改成 Java 模式匹配"
description: "在 JDK 21 跑一份五行输出的订单样例。区分空输入与缺少支付记录，再加一种状态，让编译器找出漏掉的分支。"
byline: "objectnotfound"
signal: "JEP 330 · JEP 286 · JEP 323 · JEP 358 · JEP 361 · JEP 394 · JEP 409 · JEP 440 · JEP 441 · JEP 456"
sourceLabel: "对照文档 · JEP 330"
readBasis: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNote: "待付、已付、已退，写完三个分支，我总想顺手添个“其他”。可明天把“部分退款”加进类型里，再编译一遍，我倒盼着编译器叫住我。要是页面端端正正写着“其他”，顾客问还有多少钱没退，我拿什么回答？"
question: "重新编译前，外部系统先发来一个不认识的状态。结账页该显示什么，哪一步得等人核对以后才能继续？"
---
退款列表上两笔订单都显示“资料不全”。一笔根本没有状态，另一笔有退款记录，却没带原支付。客服接下来要找的人可不一样。

把下面这份演示存成 `Order.java`，用 **JDK 21** 执行 `java Order.java`。金额单位是分，只演示全额退款。

```java
class Order {
    sealed interface State permits Pending, Paid, Refunded {}
    record Pending() implements State {}
    record Paid(int cents) implements State {}
    record Refunded(Paid original) implements State {}

    static String label(State state) {
        return switch (state) {
            case null -> "missing";
            case Pending p -> "pending";
            case Paid(int n) -> "paid " + n;
            case Refunded(Paid(int n)) -> "refunded " + n;
            case Refunded r -> "missing payment";
        };
    }
    public static void main(String[] args) {
        var paid = new Paid(250);
        for (State s : new State[]{new Pending(), paid, new Refunded(paid),
                                   new Refunded(null), null}) {
            System.out.println(label(s));
        }
    }
}
```

这个 `switch` 从上往下找第一个合适的分支。按 `main` 里的顺序读输出。前三行 `pending`、`paid 250`、`refunded 250` 对应待付、已付和全额退款。最后两个都出现了 `null`，可空的地方不同。

| 交给 label 的值 | 缺了什么 | 输出 |
| --- | --- | --- |
| `new Refunded(null)` | 退款记录在，原支付为空 | `missing payment` |
| `null` | 连订单状态也没给 | `missing` |

现在故意让编译器拦一次。在 `record Pending` 那行下面加上 `record Partial(int cents) implements State {}`，并在 `permits` 的名单末尾添上 `, Partial`。这份名单列出允许直接实现 State 的类型。再跑 `java Order.java`，原来的 `switch` 漏了一种，程序会在打印第一行之前编译失败。

在 `case null` 之前另起一行写 `case Partial(int n) -> "partial " + n;`，再把 `main` 数组末尾的 `new Refunded(null), null` 改成 `new Refunded(null), null, new Partial(80)`。重新运行，前五行照旧，第六行应该读到 `partial 80`。这里只试分支选择，退款余额另算。

## 先看哪几种订单能进来，再看分支顺序

<span id="case-056-jep-409"></span>

### JEP 409 · 给领域类型划出明确的子类名单

用几种支付结果做模型，再决定其中哪些变体允许继续派生。根类型约束下一层，标记为 non-sealed 的分支又会开放其下的扩展。

成功与拒绝可以建模为两个最终记录类。如果第三个获准子类专供插件扩展，写明为什么开放这个分支，调用方就知道在哪里仍可能遇到陌生的具体类型。

画一棵类型树，在 non-sealed 分支旁留个空位。根类型的直接子类已经列全，这个位置以后仍能长出新类型。

[Oracle · JDK 17 · sealed · permits](https://docs.oracle.com/en/java/javase/17/language/sealed-classes-and-interfaces.html)

<span id="case-063-jep-441"></span>

### JEP 441 · 模式 switch 的分支为什么讲顺序

拿上例中的退款试试。把 `case Refunded r` 整行移到 `case Refunded(Paid(int n))` 前面，两个退款样本都能被第一行接住。编译器报后面的分支不可达时，先把顺序换回来。

对字符串输入，把带守卫的空串分支放在普通字符串分支前面。分别试空串、单个空格和一个单词，明确定义判断条件到底把什么叫作空。

[Oracle · JDK 21 · Pattern Label Dominance](https://docs.oracle.com/en/java/javase/21/language/pattern-matching-switch.html)

<span id="case-062-jep-440"></span>

### JEP 440 · 从嵌套记录中一次拆出字段

用一个含坐标点的边界框做例子，另外准备内部点为空的样本。最外层类型匹配成功与整条嵌套模式匹配成功，表达的信息量不同。

造两个外层类型相同的框，一个含坐标点，另一个含 null。分别统计嵌套匹配与落空的样本，再对缺失组件作业务决定。

分别传入空的外层引用和包含空组件的记录。前者连外层类型都没匹配上，后者还要看组件位置用的是什么模式。

[Oracle · JDK 21 · Nested Record Patterns](https://docs.oracle.com/en/java/javase/21/language/record-patterns.html)

## 从旧的类型判断迁到返回值

<span id="case-045-jep-361"></span>

### JEP 361 · 让 switch 的每个分支交出一个值

箭头分支可以给出一个表达式，较复杂的块分支可以用 yield 交出结果。拿价格档位枚举试着新增一项，看穷尽性检查如何提醒维护者补上规则。

为 BASIC 和 TEAM 两个枚举值分别定价，不写默认分支。新增 EDU 后重新编译 switch 表达式，让编译成为一次计价表覆盖范围检查。

同一个分支需要先记日志再交出数值时，写成带花括号的块并用 yield 给出结果。删去 yield 试编译，就能看到哪条路径少了值。

[Oracle · JDK 17 · switch · yield](https://docs.oracle.com/en/java/javase/17/language/switch-expressions-and-statements.html)

<span id="case-051-jep-394"></span>

### JEP 394 · instanceof 的模式变量在哪些地方有效

编译器会跟踪哪些位置一定已经匹配成功，也包括否定条件提前返回之后。把解析器的入口判断分别写两种形式，看后面哪些语句能使用新变量。

在 `if (!(value instanceof String name)) return;` 之后，余下路径可直接使用 name。若移到一条非字符串也可能经过的路径，编译器就没有这种保证。

在 instanceof 判断后接 &&，右侧可以用刚绑定的变量。换成 `||` 后，右侧恰好可能在匹配失败时执行。

[Oracle · JDK 17 · instanceof · Pattern Variables](https://docs.oracle.com/en/java/javase/17/language/pattern-matching-instanceof.html)

<span id="case-044-jep-358"></span>

### JEP 358 · 从空指针提示回到出错的表达式

虚拟机生成的空指针异常可以指出失败的子表达式。分别让两个位置返回空值，比较异常详情，同时保留原始调用栈。

order 非空而 customer 为空时，失败的是随后的 email 调用；order 为空时，连 customer 都没有机会返回。在内部诊断中保留 JDK 给出的具体信息。

在 `order.customer().email()` 中，如果 `customer()` 返回 `null`，报错可以指出无法调用 `email()` 的原因。要找出谁当初漏填了顾客，仍要回看订单的构造过程。

[OpenJDK 14+36 · HotSpot · bytecodeUtils.cpp](https://github.com/openjdk/jdk/blob/jdk-14%2B36/src/hotspot/share/interpreter/bytecodeUtils.cpp)

## 逐个核对运行方式和语法版本

<span id="case-039-jep-330"></span>

### JEP 330 · 直接运行一个 Java 源文件

可把一个小型 CSV 检查器放进一个文件，把数据路径接在源文件名后面，从外层脚本检查退出码。留意启动器参数与应用参数各自的位置。

运行 `java CheckCsv.java sample.csv` 时，源文件名选择程序，sample.csv 才是传给 main 的参数。分别试不存在的文件和内容错误的一行，让外层脚本能分辨两种结果。

试一次 java Hello.java Ada。把 Ada 当作第一个程序参数打印出来，便能看清源文件名是在哪一步被启动器消费掉的。

[Oracle · JDK 17 · java · Source-File Mode](https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html#using-source-file-mode-to-launch-single-file-source-code-programs)

<span id="case-030-jep-286"></span>

### JEP 286 · 从初始化表达式读懂 var

用 ArrayList 创建对象，推断出的变量便可能拥有写成 List 时看不到的方法。再试着把另一种 List 实现赋给它，差别会出现在编译阶段。

在两个方法里分别声明 `var names = new ArrayList<String>();` 和 `List<String> names = new ArrayList<>();`。随后把 `new LinkedList<>()` 赋给 names，只有后一种通过。最初创建的对象在两种情况下都是 ArrayList。

局部变量用 var 接住 `new ArrayList<String>()` 后，可以调用 ensureCapacity。把声明改回 `List<String>`，这一行就编译不过了。

[Oracle · JDK 17 · var](https://docs.oracle.com/en/java/javase/17/language/local-variable-type-inference.html)

<span id="case-037-jep-323"></span>

### JEP 323 · 为什么 lambda 形参也能写 var

同一个 lambda 的参数声明风格必须一致。拿带两个参数的比较器试，比看单参数例子更容易发现混用的限制。

在双参数 lambda 中对照 `(var left, var right)` 与 `(left, right)`，两者都能推断类型。在第一种写法上加注解，再单独去掉第二个参数的 var，就能看见一致性规则。

同一组形参可以都写 var，也可以都省略类型。把一个形参改成显式 String，另一个仍写 var，编译器就会拒绝。

[Oracle · JDK 17 · var · lambda](https://docs.oracle.com/en/java/javase/17/language/local-variable-type-inference.html)

<span id="case-065-jep-456"></span>

### JEP 456 · 用下划线表明这个位置的值不会再用

在记录模式中保留真正参与计算的组件，明确忽略其余位置。读者便能看出哪个位置只为描述结构，哪个值会影响结果。

设一个点只有第二个坐标参与计算。记录模式里用下划线替掉第一个无用绑定，读者便不必揣摩那个变量名本来就没有的业务含义。

把第一个变量改名为 ignored，编译器仍允许后文使用它。换成下划线，误用就会在编译时暴露。

[Oracle · JDK 22 · Unnamed Variables and Patterns](https://docs.oracle.com/en/java/javase/22/language/unnamed-variables-and-patterns.html)

下划线的例子单独用 JDK 22 验证。若支付记录里还带着可改动的明细，把副本也测一遍。 [谁还能改这份数据，谁负责关掉资源](/zh/reading/field-java-ownership/)
