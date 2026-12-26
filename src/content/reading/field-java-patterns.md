---
category: "technology"
weight: 30
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html#using-source-file-mode-to-launch-single-file-source-code-programs"
sourceDate: "2026-12-22"
titleZh: "把一串类型判断改成 Java 模式匹配"
descriptionZh: "在 JDK 21 跑一份五行输出的订单样例。区分空输入与缺少支付记录，再加一种状态，让编译器找出漏掉的分支。"
bylineZh: "objectnotfound"
signalZh: "JEP 330 · JEP 286 · JEP 323 · JEP 358 · JEP 361 · JEP 394 · JEP 409 · JEP 440 · JEP 441 · JEP 456"
sourceLabelZh: "对照文档 · JEP 330"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "待付、已付、已退，写完三个分支，我总想顺手添个“其他”。可明天把“部分退款”加进类型里，再编译一遍，我倒盼着编译器叫住我。要是页面端端正正写着“其他”，顾客问还有多少钱没退，我拿什么回答？"
questionZh: "重新编译前，外部系统先发来一个不认识的状态。结账页该显示什么，哪一步得等人核对以后才能继续？"
titleEn: "Replacing a chain of Java type checks with patterns"
descriptionEn: "Run five order states on JDK 21. Compare a missing payment with a missing state, then add a subtype and see which switch expression stops compiling."
bylineEn: "objectnotfound"
signalEn: "JEP 330 · JEP 286 · JEP 323 · JEP 358 · JEP 361 · JEP 394 · JEP 409 · JEP 440 · JEP 441 · JEP 456"
sourceLabelEn: "Reference · JEP 330"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "Pending, paid, refunded. I’m tempted to add “other” and call it a day. But when we add partial refunds to the type and recompile, I’d like the compiler to stop me. If the page just says “other,” what do I tell a customer asking how much we still owe them?"
questionEn: "Before you recompile, an outside service sends an unfamiliar status. What should the checkout page show, and which step should wait for someone to check?"
---
Two refunds say “incomplete.” One has no state at all. The other has a refund record with no original payment. The support agent needs to ask two different questions.

Save this as `Order.java` and run `java Order.java` with **JDK 21**. Amounts are in cents and the example models full refunds only.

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

The `switch` takes the first matching branch, reading downwards. Follow the array in `main`. The first three lines are `pending`, `paid 250` and `refunded 250`. Both remaining inputs contain `null`. Look at where it appears.

| Input to label | What is missing | Output |
| --- | --- | --- |
| `new Refunded(null)` | The refund exists but its original payment is absent | `missing payment` |
| `null` | The entire state is absent | `missing` |

Try to get the compiler to stop you. Below the `record Pending` line add `record Partial(int cents) implements State {}` and append `, Partial` to the `permits` list of allowed direct implementations of State. Run `java Order.java` again. The `switch` now misses a state. Compilation fails before the first line prints.

On its own line before `case null` add `case Partial(int n) -> "partial " + n;`. At the end of the array in `main` change `new Refunded(null), null` to `new Refunded(null), null, new Partial(80)`. Run again. The original five lines should be followed by `partial 80`. This checks branch selection. Computing the remaining balance is a separate task.

## Trace the permitted types and the order of the cases

<span id="case-056-jep-409"></span>

### JEP 409 · Sealed Classes

Model a payment result with a few allowed cases and decide which variants may themselves be extended. A sealed root controls the direct subtypes. A non-sealed branch deliberately reopens the hierarchy below it.

A success and a decline can both be final record classes. If a third permitted subtype represents plug-ins, documenting why that branch is open tells consumers where they can still encounter unfamiliar concrete classes.

Draw the type tree and leave a space below a non-sealed branch. A complete list of direct children still leaves room for descendants.

[Oracle · JDK 17 · sealed · permits](https://docs.oracle.com/en/java/javase/17/language/sealed-classes-and-interfaces.html)

<span id="case-063-jep-441"></span>

### JEP 441 · Pattern Matching for switch

Move the entire `case Refunded r` line above `case Refunded(Paid(int n))`. Both refund examples now fit the earlier branch. When the compiler flags the later one as unreachable, restore the original order.

For string inputs, put a guarded empty-string case ahead of the general string case. Test the empty string, a single space and a non-empty word. Those three examples pin down exactly what the guard considers empty.

[Oracle · JDK 21 · Pattern Label Dominance](https://docs.oracle.com/en/java/javase/21/language/pattern-matching-switch.html)

<span id="case-062-jep-440"></span>

### JEP 440 · Record Patterns

Try a point inside a bounding box and check the cases where the nested component is absent. A successful outer type match alone says less than a successful nested pattern.

Construct two boxes with the same outer type, one holding a point and one holding null. Count the nested-pattern matches first and the remaining inputs separately. an empty component deserves an explicit domain decision.

Compare a null outer reference with a record containing a null component. Only the second reaches the component pattern.

[Oracle · JDK 21 · Nested Record Patterns](https://docs.oracle.com/en/java/javase/21/language/record-patterns.html)

## Move from type checks to a result

<span id="case-045-jep-361"></span>

### JEP 361 · Switch Expressions

An arrow arm can return a simple expression, while a block arm can produce a value with yield. Try a pricing enum and temporarily add a new constant to see what exhaustiveness checking tells the maintainer.

For an enum of BASIC and TEAM, give each constant a price and omit a default. Introduce EDU and recompile the switch expression. That compilation is a deliberate check that the pricing table covers the model.

A branch that logs before producing a value can use a block with yield. Remove the yield and compile to find the path missing its value.

[Oracle · JDK 17 · switch · yield](https://docs.oracle.com/en/java/javase/17/language/switch-expressions-and-statements.html)

<span id="case-051-jep-394"></span>

### JEP 394 · Pattern Matching for instanceof

The compiler tracks where the match must have succeeded, including after an early return on the negative case. Rewrite a small parser guard both ways and check which later lines may use the new variable.

After `if (!(value instanceof String name)) return;`, name is usable on the following path. Move the read into a path that can also receive a non-string value and the compiler loses that proof.

With && the right operand can use a successful pattern binding. With `||` the right operand may run precisely because the match failed.

[Oracle · JDK 17 · instanceof · Pattern Variables](https://docs.oracle.com/en/java/javase/17/language/pattern-matching-instanceof.html)

<span id="case-044-jep-358"></span>

### JEP 358 · Helpful NullPointerExceptions

Helpful NullPointerExceptions can identify the failing subexpression for a VM-generated exception. Compare failures at two different points, preserving the original stack trace as well as the detail message.

With a non-null order whose customer is null, the failing call targets email. With a null order, evaluation stops before customer can return at all. Preserve the JDK-produced detail when passing the failure to internal diagnostics.

In `order.customer().email()`, the diagnostic can explain that `email()` failed because `customer()` returned `null`. Finding who left it blank still requires tracing order construction.

[OpenJDK 14+36 · HotSpot · bytecodeUtils.cpp](https://github.com/openjdk/jdk/blob/jdk-14%2B36/src/hotspot/share/interpreter/bytecodeUtils.cpp)

## Check the launcher and language versions

<span id="case-039-jep-330"></span>

### JEP 330 · Launch Single-File Source-Code Programs

Put a tiny CSV checker in one file, pass a filename after the source filename, and inspect the exit code from a calling script. This makes a convenient boundary between tool arguments and application arguments.

With `java CheckCsv.java sample.csv`, the source filename selects the program and sample.csv becomes an argument to main. Test a missing file separately from a malformed row so a shell script can distinguish the two outcomes.

Run java Hello.java Ada and print the first program argument. Seeing Ada tells you where the launcher stopped consuming arguments.

[Oracle · JDK 17 · java · Source-File Mode](https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html#using-source-file-mode-to-launch-single-file-source-code-programs)

<span id="case-030-jep-286"></span>

### JEP 286 · Local-Variable Type Inference

With `var`, an ArrayList initializer can expose methods that a List declaration would hide. Reassign the variable to another List implementation and the difference becomes visible at compile time.

Compare `var names = new ArrayList<String>();` with `List<String> names = new ArrayList<>();` in separate methods. A later assignment of `new LinkedList<>()` type-checks only in the second. Neither declaration changes the class of the initially created object.

A local declared with var and initialised with `new ArrayList<String>()` exposes ensureCapacity. Declare it as `List<String>` and the call fails at compile time.

[Oracle · JDK 17 · var](https://docs.oracle.com/en/java/javase/17/language/local-variable-type-inference.html)

<span id="case-037-jep-323"></span>

### JEP 323 · Local-Variable Syntax for Lambda Parameters

All parameters in a lambda must use a consistent declaration style. Trying a two-argument comparator makes the restriction easier to see than a one-argument example.

In a two-argument lambda, compare `(var left, var right)` with `(left, right)`. Both allow inference. Add an annotation to the first style and try removing var from just the second parameter to see the consistency rule.

Try var on both parameters and then omit both types. Mixing an explicit String with var in the same parameter list fails to compile.

[Oracle · JDK 17 · var · lambda](https://docs.oracle.com/en/java/javase/17/language/local-variable-type-inference.html)

<span id="case-065-jep-456"></span>

### JEP 456 · Unnamed Variables & Patterns

In a record pattern, keep the component the calculation uses and replace a deliberately ignored one with an underscore. Readers can now distinguish a structural slot from an input to the result.

Think of a two-component point whose second coordinate alone determines the result. In the corresponding record pattern, replacing the unused first binding with an underscore prevents a future reader from looking for a meaning that name never had.

Naming the first variable ignored still lets later code read it. An unnamed binding makes that accidental read a compile-time error.

[Oracle · JDK 22 · Unnamed Variables and Patterns](https://docs.oracle.com/en/java/javase/22/language/unnamed-variables-and-patterns.html)

Use JDK 22 separately for the underscore example. If the payment contains mutable lines, check the copy too. [Who can mutate the data and who closes the resource?](/reading/field-java-ownership/)
