package com.courier.couriertracking.contoller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/test-env")
    public String testEnv() {

        String uri = System.getenv("MONGODB_URI");

        if (uri == null) {
            return "MONGODB_URI is NULL";
        }

        return "MONGODB_URI FOUND";
    }
}