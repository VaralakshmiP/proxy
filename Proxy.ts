interface IChatService {
    sendMessage(user: string, message: string);
}

const offensiveStrings = ['Body Shaming', 'Religious Slurs']
const validateTheContent = (message: string):string => {
    // there may be multiple offensive words in a message, but I am considering single word
    const offensiveStringsIndex = offensiveStrings.findIndex(str => message.includes(str));
    if (offensiveStringsIndex >= 0) {
        return message.replace(offensiveStrings[offensiveStringsIndex], '****')
    }
    return message

}
class RealChatService implements IChatService {
    sendMessage(user: string, message: string) {
        console.log(`${user} has sent: ${message}`)
    }   
}
class ChatModerationProxy implements IChatService {
    private realChatService: RealChatService
    private userFrequency = {};
    constructor() {
        this.realChatService = new RealChatService();
    }
    sendMessage(user: string, message: string) {
        if (this.userFrequency[user]?.count >= 3) {
            console.log(`${user} blocked. Suspecious as spam`)
            return;
        }

        if (!this.userFrequency[user]) {
            this.userFrequency[user] = {count: 0}
        }
        this.userFrequency[user].count = this.userFrequency[user].count + 1;
        const validatedContent = validateTheContent(message);
        this.realChatService.sendMessage(user, validatedContent);
    }
}

const chatProxy = new ChatModerationProxy();
chatProxy.sendMessage('John', 'Text contains Body Shaming');

chatProxy.sendMessage('Jack', 'Hello1');
chatProxy.sendMessage('Jack', 'Hello2');
chatProxy.sendMessage('Jack', 'Hello3');
chatProxy.sendMessage('Jack', 'Hello4');


