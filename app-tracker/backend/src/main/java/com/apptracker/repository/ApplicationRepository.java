package com.apptracker.repository;

import com.apptracker.model.Application;
import com.apptracker.model.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, UUID> {
    List<Application> findByStatus(ApplicationStatus status);
    List<Application> findByCompanyContainingIgnoreCaseOrRoleContainingIgnoreCase(String company, String role);
    List<Application> findAllByOrderByAppliedDateDesc();
    long countByStatus(ApplicationStatus status);
}
