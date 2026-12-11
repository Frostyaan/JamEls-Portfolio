package jamels.service;

import jamels.config.TelegramProperties;
import jamels.dto.ApplicationResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

/** Sends a best-effort notification; an unavailable Telegram API never blocks an application. */
@Service
public class TelegramNotifier {
    private static final Logger log = LoggerFactory.getLogger(TelegramNotifier.class);
    private final TelegramProperties properties;
    private final RestClient restClient;

    public TelegramNotifier(TelegramProperties properties) {
        this.properties = properties;
        this.restClient = RestClient.create(properties.getTgApiUrl());
    }

    public void notifyNewApplication(ApplicationResponse application) {
        if (!properties.isConfigured()) {
            return;
        }
        String text = "<b>Нова заявка з сайту JAM</b>\n\n"
                + "<b>Ім’я:</b> " + escape((application.name() + " " + application.surname()).trim()) + "\n"
                + "<b>Телефон:</b> " + escape(application.phone()) + "\n"
                + "<b>Курс:</b> " + escape(application.course().name());
        try {
            restClient.post()
                    .uri("/bot{token}/sendMessage", properties.getBotToken())
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of("chat_id", properties.getChatId(), "text", text, "parse_mode", "HTML"))
                    .retrieve()
                    .toBodilessEntity();
        } catch (Exception exception) {
            log.warn("Telegram notification was not sent");
        }
    }

    private static String escape(String value) {
        return value.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
    }
}
