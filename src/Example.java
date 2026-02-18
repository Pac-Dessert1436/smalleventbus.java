import java.util.function.Consumer;

public class Example {
    private static Consumer<Integer> handler1, handler2;
    public static SmallEventBus<Integer> seb;

    static {
        handler1 = num -> System.out.println("Handler #1: " + num);
        handler2 = num -> System.out.println("Handler #2: " + num);
        seb = new SmallEventBus<>(false);
    }

    public static void main(String[] args) {
        seb.register(handler1);
        seb.register(handler2);
        seb.send(200);
        seb.unregister(handler1);
        seb.send(300);
        seb.unregisterAll();
        seb.send(404);
    }
}