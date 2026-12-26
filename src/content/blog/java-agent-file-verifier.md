---
title: "Three JUnit checks for an assistant that says it saved a file"
description: "Replay a correct save, an empty promise and a change to a neighbouring file. Use a temporary directory to test whether your verifier catches both mistakes."
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","JUnit","AI agents"]
featured: false
draft: false
summaryZh: "用临时目录重放正常保存、只回复成功和误改旁边文件三种结果，验证程序能否识别两种错误。"
---

Ask an assistant to change v1 to v2 in a draft. There’s a private note in the same directory that we never asked it to touch. The chat says “Saved”. Open the draft and there’s v2. Open the note and there’s v2 as well.

Let’s reproduce that accidental edit and see whether our verifier catches it.

The [Hugging Face guide to agent evaluation](https://huggingface.co/blog/agentic-evals) separates the task, the run and the verifier that checks the final state. We can test that last component in isolation. Giving it three known outcomes exposes gaps in the acceptance criteria before a model enters the loop.

## Write a small contract for the directory

Each test starts in an empty directory. The file `draft.txt` contains `v1` and a newline. The file `notes.txt` contains `keep` and a newline. Delivery must leave exactly those two files. The draft changes to `v2` and the note keeps its original text. The exercise uses LF line endings throughout.

| Replay | Draft | Note | Expected verdict |
| --- | --- | --- | --- |
| save | v2 | keep | Accept |
| claim | v1 | keep | Flag the stale draft |
| spill | v2 | v2 | Flag the overwritten note |

The third row deserves a test of its own. A verifier that reads only the draft gives the first and third rows identical scores.

## Test the verifier with known outcomes

Use JDK 17 and save the code as `SaveCheckTest.java`. Put the main [JUnit Platform Console Standalone 1.11.4 JAR](https://repo.maven.apache.org/maven2/org/junit/platform/junit-platform-console-standalone/1.11.4/) in the same directory. [JUnit Jupiter’s temporary directory support](https://docs.junit.org/5.11.4/user-guide/index.html#writing-tests-built-in-extensions-TempDirectory) gives each test instance its own workspace here.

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

[Download the three examples](/downloads/java-ai-workshops-20261221.zip) · `SaveCheckTest.java`

Run these commands from that directory. Each class path has a single entry, so the commands work in both PowerShell and common Unix shells.

```sh
javac -cp junit-platform-console-standalone-1.11.4.jar SaveCheckTest.java
java -jar junit-platform-console-standalone-1.11.4.jar execute -cp . -c SaveCheckTest
```

## Why all three tests should pass

Follow `collateralEdit`. The call to `fixture("spill")` puts v2 in both files. The draft should satisfy `verifyFiles`, then the note should trigger an error with `notes` in the message. The job of `assertThrows` is to catch that expected error. Catch it and confirm the file label, and JUnit shows green.

In `claimOnly` the expected error names `draft` because the old version is still there. Only `saved` should get through all the file checks without an error.

Try removing the assertion about the note from `verifyFiles`. Recompile and run again. The `collateralEdit` test should fail. There are still two files, so a file count alone misses the overwrite. Restore the assertion and run the suite again.

## Connect a real run

Keep the initial files and `verifyFiles`. Replace the branches that manufacture the result with a controlled task runner. Wait for the writer to finish and have an independent test process inspect the output. Save the task ID, tool calls and file differences. Start with the failing assertion, then use the corresponding call to distinguish a wrong path from an interrupted write.

This contract covers the contents of two small text files and the top-level entry count. Permissions, symbolic links and writes outside this directory each require their own checks and execution controls. A temporary directory separates the fixtures.

## Reflection

The draft went from v1 to v2. I’d still reserve a spot in the test for quiet little `notes.txt`, whose entire job is to stay exactly as it was. Otherwise a passing result tells me very little about what happened next door.

## A question to consider

Both runs leave `notes.txt` with its original contents. In one of them the assistant overwrote the note and then restored it. Which entries in the activity log would help you tell the runs apart?
