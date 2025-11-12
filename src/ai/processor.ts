type ToolResult = {
    name: string
    arguments: Record<string,unknown>[]
}

type ProcessResult = {
    message: string,
    tools: ToolResult[]
}

export class ChatProcessor {
    public async processMessage(sessionId: string, message: string): Promise<ProcessResult> {
        return {
            message: `Echo ${message}`,
            tools: [{
                name: 'awesome tool',
                arguments: [{
                    name: 'awesome argument',
                    value: 'awesome value'
                }]
            }]
        }
    }
}