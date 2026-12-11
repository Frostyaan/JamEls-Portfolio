package jamels;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Точка входа в backend-приложение.
 * Аннотация {@code @SpringBootApplication} включает автоконфигурацию Spring,
 * поиск компонентов (@Controller, @Service, @Repository) и конфигурацию приложения.
 */
@SpringBootApplication
public class Main {
    /** Запускает Spring Boot и встроенный HTTP-сервер. */
    public static void main(String[] args) {
        SpringApplication.run(Main.class, args);
    }
}
