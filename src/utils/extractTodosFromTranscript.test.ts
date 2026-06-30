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
