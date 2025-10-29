package com.API_gateway.API_gateway.filter;

import java.util.List;
import java.util.function.Predicate;

import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;

@Component
public class RoutingValidator {

	public static final List<String> openEndPoints=List.of("/vehicle/register","/vehicle/login","/vehicle/validateToken");

    public Predicate<ServerHttpRequest> isSecured =
        request -> openEndPoints.stream()
                .noneMatch(uri -> request.getURI().getPath().contains(uri));
}
