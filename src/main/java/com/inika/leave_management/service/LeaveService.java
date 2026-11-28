package com.inika.leave_management.service;

import com.inika.leave_management.dto.LeaveRequestDto;
import com.inika.leave_management.dto.LeaveResponse;
import com.inika.leave_management.entity.LeaveRequest;
import com.inika.leave_management.entity.LeaveStatus;
import com.inika.leave_management.entity.User;
import com.inika.leave_management.exception.BadRequestException;
import com.inika.leave_management.exception.ResourceNotFoundException;
import com.inika.leave_management.repository.LeaveRequestRepository;
import lombok.RequiredArgsConstructor;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LeaveService {

    private final LeaveRequestRepository leaveRequestRepository;

    public LeaveResponse createLeave(LeaveRequestDto dto) {

        if (dto.getEndDate().isBefore(dto.getStartDate())) {
            throw new BadRequestException("endDate must be after startDate");
        }

      
        User user = getCurrentUser();

        LeaveRequest leave = new LeaveRequest();
        leave.setEmployee(user);
        leave.setStartDate(dto.getStartDate());
        leave.setEndDate(dto.getEndDate());
        leave.setReason(dto.getReason());
        leave.setStatus(LeaveStatus.PENDING);

        LeaveRequest saved = leaveRequestRepository.save(leave);

        return mapToResponse(saved);
    }

    public List<LeaveResponse> getMyLeaves() {
    User user = getCurrentUser();
    return leaveRequestRepository.findByEmployeeIdOrderByStartDateDesc(user.getId())
            .stream()
            .map(this::mapToResponse)
            .toList();
    }

    public List<LeaveResponse> getAllLeaves() {
    return leaveRequestRepository.findAll()
            .stream()
            .map(this::mapToResponse)
            .toList();
    }

    public LeaveResponse approve(Long id) {
    LeaveRequest leave = leaveRequestRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Leave not found: " + id));

    if (leave.getStatus() != LeaveStatus.PENDING) {
        throw new BadRequestException("Only PENDING requests can be approved");
    }

    leave.setStatus(LeaveStatus.APPROVED);
    LeaveRequest saved = leaveRequestRepository.save(leave);
    return mapToResponse(saved);
    }
    
    public LeaveResponse reject(Long id) {
    LeaveRequest leave = leaveRequestRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Leave not found: " + id));

    if (leave.getStatus() != LeaveStatus.PENDING) {
        throw new BadRequestException("Only PENDING requests can be rejected");
    }

    leave.setStatus(LeaveStatus.REJECTED);
    LeaveRequest saved = leaveRequestRepository.save(leave);
    return mapToResponse(saved);
    }

    // ==================== Helpers ====================

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return (User) auth.getPrincipal();
    }

    private LeaveResponse mapToResponse(LeaveRequest leave) {
        LeaveResponse res = new LeaveResponse();
        res.setId(leave.getId());
        res.setEmployeeUsername(leave.getEmployee().getUsername());
        res.setStartDate(leave.getStartDate());
        res.setEndDate(leave.getEndDate());
        res.setReason(leave.getReason());
        res.setStatus(leave.getStatus());
        return res;
    }
}