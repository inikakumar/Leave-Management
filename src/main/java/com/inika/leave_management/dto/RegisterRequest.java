package com.inika.leave_management.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter 
@Setter 
@NoArgsConstructor 
public class RegisterRequest {
    @NotBlank 
    private String username;
    @NotBlank 
    @Size(min = 6)
    private String password;
}
