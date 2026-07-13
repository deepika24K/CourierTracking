package com.courier.couriertracking.contoller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @Value("${spring.data.mongodb.uri:NOT_SET}")
    private String springMongoUri;

    @GetMapping("/test-env")
    public String testEnv() {

        String env = System.getenv("MONGODB_URI");

        return "ENV = " + env + "\n\nSPRING = " + springMongoUri;
    }
}