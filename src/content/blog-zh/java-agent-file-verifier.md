---
title: "助手说文件已保存，给它写三个 JUnit 验收测试"
description: "用临时目录重放正常保存、只回复成功和误改旁边文件三种结果，验证程序能否识别两种错误。"
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","JUnit","AI agents"]
featured: false
draft: false
---

请助手把草稿里的 v1 改成 v2。同一个目录下还有份私人笔记，没请它动。聊天框里回了一句“已保存”。打开草稿，果然是 v2。再打开笔记，里面居然也是 v2。

给这次误写做个样本，试试自己的验收程序能不能把它挑出来。

[Hugging Face 的智能体评测指南](https://huggingface.co/blog/agentic-evals)把任务、执行过程和最终状态的检查分开。这次把最后一项单独拿出来，先给检查程序本身出三道题。这样可以在接入模型之前找到验收条件里的漏洞。

## 给目录定一份小合同

每个测试从空目录开始。`draft.txt` 原本是 `v1` 加一个换行，`notes.txt` 是 `keep` 加一个换行。交付时目录里仍应只有这两个文件。草稿变成 `v2`，笔记逐字保留。示例统一使用 LF 换行。

| 重放场景 | 草稿 | 笔记 | 检查程序应该怎样回答 |
| --- | --- | --- | --- |
| save | v2 | keep | 通过 |
| claim | v1 | keep | 指出草稿仍是旧版 |
| spill | v2 | v2 | 指出笔记被改动 |

第三行值得单列。如果你的测试只读草稿，第一行和第三行会得到完全一样的分数。

## 先用已知结果考检查程序

使用 JDK 17，把代码保存成 `SaveCheckTest.java`。将 [JUnit Platform Console Standalone 1.11.4](https://repo.maven.apache.org/maven2/org/junit/platform/junit-platform-console-standalone/1.11.4/) 的同名普通 JAR 放在同一目录。练习代码使用 [JUnit Jupiter 的临时目录](https://docs.junit.org/5.11.4/user-guide/index.html#writing-tests-built-in-extensions-TempDirectory)，每个测试实例都有独立的工作区。

```java
import java.io.IOException;
import java.nio.file.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import static org.junit.jupiter.api.Assertions.*;

class SaveCheckTest {
    @TempDir Path root;

    void fixture(String mode) throws IOException {
        Files.writeString(root.resolve("draft.txt"), "v1\n");
        Files.writeString(root.resolve("notes.txt"), "keep\n");
        if (!mode.equals("claim")) {
            Files.writeString(root.resolve("draft.txt"), "v2\n");
        }
        if (mode.equals("spill")) {
            Files.writeString(root.resolve("notes.txt"), "v2\n");
        }
    }

    void verifyFiles() throws IOException {
        assertEquals("v2\n", Files.readString(root.resolve("draft.txt")), "draft");
        assertEquals("keep\n", Files.readString(root.resolve("notes.txt")), "notes");
        try (var paths = Files.list(root)) {
            assertEquals(2L, paths.count(), "entries");
        }
    }

    @Test void saved() throws IOException {
        fixture("save");
        verifyFiles();
    }

    @Test void claimOnly() throws IOException {
        fixture("claim");
        var error = assertThrows(AssertionError.class, this::verifyFiles);
        assertTrue(error.getMessage().contains("draft"));
    }

    @Test void collateralEdit() throws IOException {
        fixture("spill");
        var error = assertThrows(AssertionError.class, this::verifyFiles);
        assertTrue(error.getMessage().contains("notes"));
    }
}
```

[下载本期三个练习的源码](/downloads/java-ai-workshops-20261221.zip) · `SaveCheckTest.java`

在当前目录依次执行下面两行。两条命令各自只需要一个类路径条目，在 PowerShell 和常见的 Unix 终端里写法相同。

```sh
javac -cp junit-platform-console-standalone-1.11.4.jar SaveCheckTest.java
java -jar junit-platform-console-standalone-1.11.4.jar execute -cp . -c SaveCheckTest
```

## 为什么三项测试都应该是绿色

顺着 `collateralEdit` 读一次。`fixture("spill")` 负责把两份文件都写成 v2。`verifyFiles` 读完草稿没意见，读到笔记就该报错，错误消息里还得有 `notes`。`assertThrows` 专门等着接这个错。接到了，文件名也对，这道题就算答对，JUnit 亮绿灯。

`claimOnly` 等着抓的是 `draft` 仍停在旧版的错。只有 `saved` 那一次，检查程序应当一路读完，什么错也不报。

试着删掉 `verifyFiles` 中检查笔记的那一行，重新编译并运行。`collateralEdit` 会失败。文件总数仍为二，任何只数文件的规则都发现不了这次覆盖。恢复断言，再跑一次。

## 接入真实执行记录时

保留两份起始文件和 `verifyFiles`，把生成结果的分支换成受控的任务执行器。等工具报告写入完成，再让独立的测试进程读取结果。保存任务编号、工具调用记录和文件差异。先看哪一条断言失败，再回到对应调用，查出路径选错还是写入中断。

这份合同只检查两个小文本文件和顶层目录项数量。若任务还要求保留权限、拒绝符号链接或禁止触碰其他目录，就需要另外设置执行隔离与文件检查。临时目录只负责隔开测试样本。

## 读后有感

草稿从 v1 变成 v2，验收还得给旁边安安静静的 `notes.txt` 留个位置。它唯一的工作就是保持原样。少了这位证人，测试只知道该改的改了，隔壁文件受没受牵连就说不准了。

## 思考

两次执行结束，`notes.txt` 都和原来一样。助手有一次把笔记覆盖了又恢复。哪几条操作记录能把那次找出来？
