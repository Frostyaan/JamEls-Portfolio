package jamels.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "jamels.telegram")
public class TelegramProperties {
    /** Bot token from @BotFather. Leave blank to disable notifications. */
    private String botToken = "";
    /** Telegram Bot API base URL. */
    private String tgApiUrl = "https://api.telegram.org";
    /** Private chat, group, or channel ID that receives new applications. */
    private String chatId = "";

    public boolean isConfigured() {
        return !botToken.isBlank() && !chatId.isBlank();
    }
}
