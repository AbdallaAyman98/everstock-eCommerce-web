package org.example.cleanup;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class DatabaseResetJob {

    private final DatabaseResetService databaseResetService;

    public DatabaseResetJob(DatabaseResetService databaseResetService) {
        this.databaseResetService = databaseResetService;
    }

    @Scheduled(
            cron = "0 0 0 * * *",
            zone = "Africa/Cairo"
    )
    public void resetDatabase() {
        databaseResetService.resetDemoDatabase();
    }
}