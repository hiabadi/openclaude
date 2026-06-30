1. **Extract function**: Use `run_in_bash_session` with `cat << 'EOF'` to create `src/utils/extractTodosFromTranscript.ts` containing:
```typescript
import type { Message } from '../types/message.js'
import { TODO_WRITE_TOOL_NAME } from '../tools/TodoWriteTool/constants.js'
import type { TodoList } from './todo/types.js'
import { TodoListSchema } from './todo/types.js'

export function extractTodosFromTranscript(messages: Message[]): TodoList {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i]
    if (msg?.type !== 'assistant') continue
    const toolUse = msg.message.content.find(
      block => block.type === 'tool_use' && block.name === TODO_WRITE_TOOL_NAME,
    )
    if (!toolUse || toolUse.type !== 'tool_use') continue
    const input = toolUse.input
    if (input === null || typeof input !== 'object') return []
    const parsed = TodoListSchema().safeParse(
      (input as Record<string, unknown>).todos,
    )
    return parsed.success ? parsed.data : []
  }
  return []
}
```
Use `replace_with_git_merge_diff` to remove the function from `src/utils/sessionRestore.ts` and add the import `import { extractTodosFromTranscript } from './extractTodosFromTranscript.js'`:
```
<<<<<<< SEARCH
import {
  getCurrentWorktreeSession,
  restoreWorktreeSession,
} from './worktree.js'

type ResumeResult = {
=======
import { extractTodosFromTranscript } from './extractTodosFromTranscript.js'
import {
  getCurrentWorktreeSession,
  restoreWorktreeSession,
} from './worktree.js'

type ResumeResult = {
>>>>>>> REPLACE
<<<<<<< SEARCH
function extractTodosFromTranscript(messages: Message[]): TodoList {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i]
    if (msg?.type !== 'assistant') continue
    const toolUse = msg.message.content.find(
      block => block.type === 'tool_use' && block.name === TODO_WRITE_TOOL_NAME,
    )
    if (!toolUse || toolUse.type !== 'tool_use') continue
    const input = toolUse.input
    if (input === null || typeof input !== 'object') return []
    const parsed = TodoListSchema().safeParse(
      (input as Record<string, unknown>).todos,
    )
    return parsed.success ? parsed.data : []
  }
  return []
}

/**
 * Restore session state (file history, attribution, todos) from log on resume.
=======
/**
 * Restore session state (file history, attribution, todos) from log on resume.
>>>>>>> REPLACE
```

2. **Add test file**: Use `run_in_bash_session` to create `src/utils/extractTodosFromTranscript.test.ts` with:
```typescript
import { test, expect, describe } from "bun:test"
import { extractTodosFromTranscript } from "./extractTodosFromTranscript.js"
import type { Message } from "../types/message.js"

describe("extractTodosFromTranscript", () => {
    test("returns empty list if no messages", () => {
        expect(extractTodosFromTranscript([])).toEqual([])
    })

    test("returns empty list if no assistant messages", () => {
        const messages = [
            { type: "user", message: { role: "user", content: "hello" } },
        ] as any as Message[];
        expect(extractTodosFromTranscript(messages)).toEqual([])
    })

    test("extracts todos from tool use block", () => {
        const messages = [
            {
                type: "assistant",
                message: {
                    role: "assistant",
                    content: [
                        {
                            type: "tool_use",
                            name: "TodoWrite",
                            input: {
                                todos: [
                                    { content: "Fix bug", status: "pending", activeForm: "Fixing bug" },
                                    { content: "Write tests", status: "completed", activeForm: "Writing tests" },
                                ],
                            },
                        },
                    ],
                },
            },
        ] as any as Message[];
        expect(extractTodosFromTranscript(messages)).toEqual([
            { content: "Fix bug", status: "pending", activeForm: "Fixing bug" },
            { content: "Write tests", status: "completed", activeForm: "Writing tests" },
        ])
    })

    test("returns empty list if parsing fails", () => {
        const messages = [
            {
                type: "assistant",
                message: {
                    role: "assistant",
                    content: [
                        {
                            type: "tool_use",
                            name: "TodoWrite",
                            input: {
                                todos: [
                                    { content: "Fix bug", status: "invalid_status", activeForm: "Fixing bug" },
                                ],
                            },
                        },
                    ],
                },
            },
        ] as any as Message[];
        expect(extractTodosFromTranscript(messages)).toEqual([])
    })
})
```
3. **Verify changes**: Use `run_in_bash_session` with `cat src/utils/sessionRestore.ts | grep extractTodosFromTranscript` to confirm the import is correct and the function definition is removed, and check `ls src/utils/extractTodosFromTranscript*` to verify the new files exist.
4. **Verification**: Use `run_in_bash_session` to run `bun install`, `bun test`, and `bun run typecheck` in the repository root, and execute `cd vscode-extension/openclaude-vscode && pnpm run lint`.
5. Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.
6. **Submit PR**: Use `submit` to submit the PR as Sage. The PR title must be `🧪 Sage: cover extractTodosFromTranscript edge cases`. The description must explicitly include the headers: '## 💡 What', '## 🎯 Why', '## 🧪 The test', '## 🛡️ Mutation reasoning', '## 🔁 Flakiness check', '## ✅ Checks', and '## 🔁 Follow-ups'.
