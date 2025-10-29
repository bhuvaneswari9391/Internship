package com.API_gateway.API_gateway.filter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.reactive.function.client.WebClient;

import reactor.core.publisher.Mono;

@Component
public class AuthenticationGatewayFilterFactory
		extends AbstractGatewayFilterFactory<AuthenticationGatewayFilterFactory.Config> {

	public AuthenticationGatewayFilterFactory() {
		super(Config.class);
	}

	@Autowired
	RoutingValidator routingValidator;
	@Autowired
	RestTemplate restTemplate;
	@Autowired
	private WebClient.Builder webClientBuilder;

	public static class Config {
	}

	@Override
	public GatewayFilter apply(Config config) {
		System.out.println("hello");
		// TODO Auto-generated method stub
		return ((exchange, chain) -> {
			ServerHttpRequest request = exchange.getRequest();
			String Path = request.getPath().toString();
			System.out.println(Path);
			System.out.println(routingValidator.isSecured.test(request) + "before");
			if (routingValidator.isSecured.test(request)) {
				System.out.println(routingValidator.isSecured.test(request) + " TRUE");
				if (!request.getHeaders().containsKey(HttpHeaders.AUTHORIZATION)) {
					System.out.println("No AUTHORIZATION");
					throw new RuntimeException("Missing Authorization....................");
				}
				String authHeader = request.getHeaders().get(HttpHeaders.AUTHORIZATION).get(0);
				System.out.println(authHeader);
				if (authHeader != null && authHeader.startsWith("Bearer ")) {
					authHeader = authHeader.substring(7);
					System.out.println(" Token" + authHeader);
				}
				try {
					return webClientBuilder.build().get()
							.uri("http://userservice/vehicle/validateToken?Authorization=" + authHeader).retrieve()
							.bodyToMono(String.class)
							.doOnNext(role -> System.out.println("Role from Auth Service: " + role))
							.doOnError(err -> System.err.println("Error in WebClient: " + err.getMessage()))
							.flatMap(role -> {
								System.out.println("Inside flatMap with role: " + role);

								String path = exchange.getRequest().getPath().toString();

								if (path.startsWith("/admin/") && role.equalsIgnoreCase("ADMIN")) {
									System.out.println("Matched ADMIN route for path: " + path);
									return chain.filter(exchange);
								} else if (path.startsWith("/badmin/") && role.equalsIgnoreCase("BADMIN")) {
									System.out.println("Matched BADMIN route for path: " + path);
									return chain.filter(exchange);
								} else if (path.startsWith("/customer/") && role.equalsIgnoreCase("CUSTOMER")) {
									System.out.println("Matched CUSTOMER route for /customer path: " + path);
									return chain.filter(exchange);
								} else if ((path.startsWith("/vehicle/users") || path.startsWith("/vehicle/users/"))
										&& (role.equalsIgnoreCase("ADMIN") || role.equalsIgnoreCase("BADMIN")
												|| role.equalsIgnoreCase("CUSTOMER"))) {
									System.out.println("Matched USER route for /vehicle/users path: " + path);
									return chain.filter(exchange);
								} else if (path.startsWith("/admin/badmin/branch-stock")
										&& (role.equalsIgnoreCase("ADMIN") || role.equalsIgnoreCase("BADMIN"))) {
									System.out.println(
											"Matched ADMIN/BADMIN route for /admin/badmin/branch-stock path: " + path);
									return chain.filter(exchange);
								} else {
									System.out.println("No matching role or path. Access forbidden. Path: " + path
											+ ", Role: " + role);
									exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
									return exchange.getResponse().setComplete();
								}
							})

							.onErrorResume(e -> Mono.error(new RuntimeException("Unauthorized Access to Application")));

				}

				catch (Exception e) {

					throw new RuntimeException("Unauthorised Access to Application" + e.getMessage());
				}
			}

			return chain.filter(exchange);
		});
	}

}

