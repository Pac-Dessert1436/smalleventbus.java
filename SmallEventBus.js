class SmallEventBus {
    #handlers = [];
    #useErrorStream;

    constructor(useErrorStream = true) {
        this.#useErrorStream = useErrorStream;
    }

    #debugPrint(message) {
        if (!this.#useErrorStream) {
            console.log(message);
        } else {
            console.error(message);
        }
    }

    register(handler) {
        if (handler == null) {
            throw new Error("Handler cannot be null");
        }
        if (this.#handlers.includes(handler)) {
            this.#debugPrint("Handler already registered - overwriting handler.");
        }
        this.#handlers.push(handler);
    }

    send(message) {
        if (this.#handlers.length === 0) {
            this.#debugPrint("Cannot send message - no handler registered.");
        } else {
            this.#handlers.forEach(handler => handler(message));
        }
    }

    unregister(handler) {
        if (this.#handlers.length === 0) {
            this.#debugPrint("Cannot unregister - no handler registered.");
        } else {
            const index = this.#handlers.indexOf(handler);
            if (index !== -1) {
                this.#handlers.splice(index, 1);
            } else {
                this.#debugPrint("Handler not found - cannot unregister.");
            }
        }
    }

    unregisterAll() {
        if (this.#handlers.length === 0) {
            this.#debugPrint("Cannot unregister all - no handler registered.");
        } else {
            this.#handlers = [];
        }
    }
}

/**
 * Main function to be directly run on Node.js, to demonstrate the usage of SmallEventBus.
 * Use the command `node SmallEventBus.js` to run this file.
 */
function main() {
    const handler1 = num => console.log("Handler #1: " + num);
    const handler2 = num => console.log("Handler #2: " + num);
    const eventBus = new SmallEventBus();
    eventBus.register(handler1);
    eventBus.register(handler2);
    eventBus.send(100);
    eventBus.unregister(handler1);
    eventBus.send(200);
    eventBus.unregisterAll();
    eventBus.send(300);
}

// NOTE: This file is designed to be directly run on Node.js.
// If you're working on a larger project, comment out the main function call.
if (require.main === module) {
    main();
}