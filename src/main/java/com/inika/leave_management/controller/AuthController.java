package com.inika.leave_management.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.inika.leave_management.dto.AuthResponse;
import com.inika.leave_management.dto.LoginRequest;
import com.inika.leave_management.dto.RegisterRequest;
import com.inika.leave_management.service.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    @PostMapping("/api/auth/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest req)
    {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(req));

    }
    @PostMapping("/api/auth/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest req)
    {
        
        return ResponseEntity.ok(authService.login(req));
    }
    

}
