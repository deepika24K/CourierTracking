package com.courier.couriertracking.util;

import java.util.Random;

public class TrackingNumberGenerator {

    private TrackingNumberGenerator() {
        // Prevent object creation
    }

    public static String generateTrackingId() {

        Random random = new Random();

        int number = 100000 + random.nextInt(900000);

        return "TRK" + number;
    }
}