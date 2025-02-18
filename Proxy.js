var offensiveStrings = ['Body Shaming', 'Religious Slurs'];
var validateTheContent = function (message) {
    // there may be multiple offensive words in a message, but I am considering single word
    var offensiveStringsIndex = offensiveStrings.findIndex(function (str) { return message.includes(str); });
    if (offensiveStringsIndex >= 0) {
        return message.replace(offensiveStrings[offensiveStringsIndex], '****');
    }
    return message;
};
var RealChatService = /** @class */ (function () {
    function RealChatService() {
    }
    RealChatService.prototype.sendMessage = function (user, message) {
        console.log("".concat(user, " has sent: ").concat(message));
    };
    return RealChatService;
}());
var ChatModerationProxy = /** @class */ (function () {
    function ChatModerationProxy() {
        this.userFrequency = {};
        this.realChatService = new RealChatService();
    }
    ChatModerationProxy.prototype.sendMessage = function (user, message) {
        var _a;
        if (((_a = this.userFrequency[user]) === null || _a === void 0 ? void 0 : _a.count) >= 3) {
            console.log("".concat(user, " blocked. Suspecious as spam"));
            return;
        }
        if (!this.userFrequency[user]) {
            this.userFrequency[user] = { count: 0 };
        }
        this.userFrequency[user].count = this.userFrequency[user].count + 1;
        var validatedContent = validateTheContent(message);
        this.realChatService.sendMessage(user, validatedContent);
    };
    return ChatModerationProxy;
}());
var chatProxy = new ChatModerationProxy();
chatProxy.sendMessage('John', 'Text contains Body Shaming');
chatProxy.sendMessage('Jack', 'Hello1');
chatProxy.sendMessage('Jack', 'Hello2');
chatProxy.sendMessage('Jack', 'Hello3');
chatProxy.sendMessage('Jack', 'Hello4');
