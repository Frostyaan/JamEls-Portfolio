package jamels.service;

import jakarta.persistence.EntityManager;
import org.hibernate.Session;
import org.springframework.stereotype.Component;

import java.sql.PreparedStatement;

/**
 * Serializes creation of a user with the same phone inside the current transaction.
 * The lock is held until commit, so a concurrent request observes the inserted row.
 */
@Component
public class PhoneLock {

    private final EntityManager entityManager;

    public PhoneLock(EntityManager entityManager) {
        this.entityManager = entityManager;
    }

    public void lock(String phone) {
        Session session = entityManager.unwrap(Session.class);
        session.doWork(connection -> {
            try (PreparedStatement statement = connection.prepareStatement(
                    "SELECT pg_advisory_xact_lock(hashtextextended(?, 0))")) {
                statement.setString(1, phone);
                statement.execute();
            }
        });
    }
}
