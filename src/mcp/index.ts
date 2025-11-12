import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";  
import { z } from "zod";  
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";  
  
// const emailService = new EmailService();  
// const userService = new UserService();  
const server = new McpServer({  
  name: "demo-server",  
  version: "1.0.0"  
});  

server.registerTool('send_message', {
    title: 'Отправить сообщение',
    description: 'Данный инструмент позволяет отправить сообщение. Текст сообщения обязателен',
    inputSchema: {
        text: z.string()
    },
},
(req) => {
    return {
        content: [{
            type: 'text',
            text: `Сообщение ${req.text} отправлено`
        }]
    }
})

const transport = new StdioServerTransport();  
server.connect(transport);
  