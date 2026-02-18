# `smalleventbus.java` - A Simple Event Bus Implementation in Java & JavaScript

## Description
`smalleventbus.java` is a simple yet powerful event bus implementation available in both Java and JavaScript. It provides a lightweight mechanism for components to communicate with each other through events, enabling loose coupling and better separation of concerns in your applications.

The design of this project is inspired by the message router pattern in VB.NET, but simplified and enhanced using Java's generic type system (with a flexible, type-less approach in JavaScript). See the [VB.NET Message Event Framework Project](https://github.com/Pac-Dessert1436/MessageEventFrameworkVB) for the original inspiration.

## Features
- Simple and lightweight event bus implementation
- Supports registering, unregistering, and sending events
- Option to use error stream for debug logging
- Type-safe event handling in Java
- Flexible, dynamic event handling in JavaScript
- Easy integration into existing projects
- Minimal boilerplate code required

## Usage

### For Java
1. Include the `SmallEventBus.java` file in your Java project.
2. Create an instance of `SmallEventBus` by specifying the event type.
3. Register event handlers using the `register` method.
4. Send events using the `send` method.
5. Unregister event handlers using the `unregister` method or unregister all handlers using `unregisterAll`.

#### Java Example
```java
// Create an event bus for String events
SmallEventBus<String> eventBus = new SmallEventBus<>();

// Register an event handler
eventBus.register(event -> {
    System.out.println("Received event: " + event);
});

// Send an event
eventBus.send("Hello, Event Bus!");

// Unregister all handlers when done
eventBus.unregisterAll();
```

### For JavaScript
1. Include the `SmallEventBus.js` file in your JavaScript project. *__Remember to remove the main function call at the end of the file when used as a module.__*
2. Create an instance of `SmallEventBus` (no type specification needed).
3. Register event handlers using the `register` method.
4. Send events using the `send` method.
5. Unregister event handlers using the `unregister` method or unregister all handlers using `unregisterAll`.

#### JavaScript Example
```javascript
// Create an event bus
const eventBus = new SmallEventBus();

// Register an event handler
eventBus.register(event => {
    console.log('Received event:', event);
});

// Send an event
eventBus.send('Hello, Event Bus!');

// Unregister all handlers when done
eventBus.unregisterAll();
```

## Personal Notes
This project represents my journey of exploring new technologies and expanding my skill set. While I'm navigating a transition in my academic and professional path, I've found great joy in creating practical tools like this event bus implementation.

With a background in Chinese Medicine, I'm now exploring the world of software development, bringing a unique perspective that combines different fields of knowledge. This project is one step in my ongoing learning process, allowing me to practice both Java and JavaScript while building something that could be useful for other developers.

I'm excited about the possibilities that lie ahead as I continue to grow my technical skills. By combining my passion for technology with my diverse background, I believe I can bring valuable insights to future projects and opportunities.

Every project, no matter how small, is a building block in the journey of growth. This event bus implementation is not just a technical exercise, but a testament to the power of curiosity and the willingness to learn new things.

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.