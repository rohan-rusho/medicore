package com.medicore.api.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI mediCoreOpenApi() {
        return new OpenAPI().info(new Info()
                .title("MediCore API")
                .version("0.1.0")
                .description("REST API for the MediCore healthcare and pharmacy management ecosystem."));
    }
}
