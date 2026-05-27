with open('src/utils/promptEditor.ts', 'r') as f:
    content = f.read()

# Add shell-quote import
content = "import { parse as parseShellQuote } from 'shell-quote'\n" + content

# Fix the execFileSync
old = "execFileSync(editorCommand.split(' ')[0], [...editorCommand.split(' ').slice(1), filePath], {"
new = """
    // Use shell-quote to parse the editor command safely
    const parsedCommand = parseShellQuote(editorCommand)
    // Map any parse objects (like env vars) back to strings if necessary, though typical editor commands are just strings
    const commandArgs = parsedCommand.map(arg => typeof arg === 'string' ? arg : arg.op || '')
    const executable = commandArgs[0] || editorCommand
    const args = [...commandArgs.slice(1), filePath]

    execFileSync(executable, args, {
"""
content = content.replace(old, new)

with open('src/utils/promptEditor.ts', 'w') as f:
    f.write(content)
