package com.inika.leave_management.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter 
@Setter 
@NoArgsConstructor 
public class LeaveRequestDto {
    
    @NotNull @FutureOrPresent 
    private LocalDate startDate;
    @NotNull @FutureOrPresent 
    private LocalDate endDate;
    @NotBlank 
    @Size (max=300)
    private String reason;

}
