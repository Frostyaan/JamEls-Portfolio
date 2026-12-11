package jamels;

import jamels.config.Messages;
import jamels.config.SecurityConfig;
import jamels.controller.ApplicationController;
import jamels.controller.ReviewController;
import jamels.service.ApplicationService;
import jamels.service.ReviewService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.httpBasic;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = {ApplicationController.class, ReviewController.class}, properties = {
        "jamels.security.username=demo", "jamels.security.password=demo-password"
})
@Import({SecurityConfig.class, Messages.class})
class SecurityTest {
    @Autowired MockMvc mvc;
    @MockitoBean ApplicationService applications;
    @MockitoBean ReviewService reviews;

    @Test void personalDataRequiresAuthentication() throws Exception {
        mvc.perform(get("/api/applications")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/admin/reviews")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/admin/session")).andExpect(status().isUnauthorized());
        mvc.perform(delete("/api/reviews/1").header("X-Jamels-Admin", "1")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/applications").with(httpBasic("demo", "demo-password"))).andExpect(status().isOk());
        mvc.perform(get("/api/admin/session").with(httpBasic("demo", "demo-password")))
                .andExpect(status().isNoContent()).andExpect(content().string(""));
    }

    @Test void adminMutationsRequireCsrfHeader() throws Exception {
        mvc.perform(delete("/api/reviews/1").with(httpBasic("demo", "demo-password")))
                .andExpect(status().isForbidden());
        mvc.perform(delete("/api/reviews/1").header("X-Jamels-Admin", "1")
                .with(httpBasic("demo", "demo-password"))).andExpect(status().isOk());
        mvc.perform(post("/api/courses").with(httpBasic("demo", "demo-password")))
                .andExpect(status().isForbidden());
    }

    @Test void publicApplicationResponseContainsNoPersonalData() throws Exception {
        mvc.perform(post("/api/website-applications").contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"Example\",\"phone\":\"+1 202 555 0100\",\"courseName\":\"English\"}"))
                .andExpect(status().isNoContent()).andExpect(content().string(""));
        mvc.perform(post("/api/applications").contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"Example\",\"surname\":\"Person\",\"phone\":\"+1 202 555 0100\",\"courseId\":1}"))
                .andExpect(status().isNoContent()).andExpect(content().string(""));
    }

    @Test void corsRejectsUnlistedOrigins() throws Exception {
        mvc.perform(options("/api/applications").header("Origin", "https://untrusted.example")
                .header("Access-Control-Request-Method", "GET"))
                .andExpect(status().isForbidden());
        mvc.perform(options("/api/reviews/1").header("Origin", "https://untrusted.example")
                .header("Access-Control-Request-Method", "DELETE")
                .header("Access-Control-Request-Headers", "X-Jamels-Admin"))
                .andExpect(status().isForbidden());
    }
}
