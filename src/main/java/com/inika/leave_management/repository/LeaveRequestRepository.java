package com.inika.leave_management.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.inika.leave_management.dto.LeaveResponse;
import com.inika.leave_management.entity.LeaveRequest;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest,Long>{

    List<LeaveRequest> findByEmployeeIdOrderByStartDateDesc(Long id);
    
}
