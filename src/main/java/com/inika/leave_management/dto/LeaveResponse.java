package com.inika.leave_management.dto;

import java.time.LocalDate;

import com.inika.leave_management.entity.LeaveStatus;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter 
@Setter 
@NoArgsConstructor 
public class LeaveResponse {
    private Long id;
    private String employeeUsername;
    private LocalDate startDate;
    private LocalDate endDate;
    private String reason;
    private LeaveStatus status;
}
