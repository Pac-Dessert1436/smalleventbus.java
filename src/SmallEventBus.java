import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.function.Consumer;

public final class SmallEventBus<T> {
    private List<Consumer<T>> handlers = new ArrayList<>();
    private final boolean useErrorStreamForDebug;

    public SmallEventBus(boolean useErrorStreamForDebug) {
        this.useErrorStreamForDebug = useErrorStreamForDebug;
    }

    private void debugPrint(String message) {
        if (!useErrorStreamForDebug) {
            System.out.println(message);
        } else {
            System.err.println(message);
        }
    }

    public void register(Consumer<T> handler) {
        Objects.requireNonNull(handler, "Handler cannot be null");
        if (!handlers.contains(handler)) {
            handlers.add(handler);
        } else {
            debugPrint("Handler already registered - overwriting handler.");
        }
    }

    public void send(T message) {
        if (handlers.isEmpty()) {
            debugPrint("Cannot send message - no handler registered.");
        } else {
            handlers.forEach(handler -> handler.accept(message));
        }
    }

    public void unregister(Consumer<T> handler) {
        if (handlers.isEmpty()) {
            debugPrint("Cannot unregister - no handler registered.");
        } else {
            handlers.remove(handler);
        }
    }

    public void unregisterAll() {
        if (handlers.isEmpty()) {
            debugPrint("Cannot unregister all - no handler registered.");
        } else {
            handlers.clear();
        }
    }
}