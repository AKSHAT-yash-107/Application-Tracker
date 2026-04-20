package com.apptracker.service;

import com.apptracker.model.Application;
import com.apptracker.model.ApplicationStatus;
import com.apptracker.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.*;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository repository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    public List<Application> getAll() {
        return repository.findAllByOrderByAppliedDateDesc();
    }

    public Optional<Application> getById(UUID id) {
        return repository.findById(id);
    }

    public List<Application> getByStatus(ApplicationStatus status) {
        return repository.findByStatus(status);
    }

    public List<Application> search(String query) {
        return repository.findByCompanyContainingIgnoreCaseOrRoleContainingIgnoreCase(query, query);
    }

    public Application create(Application application) {
        return repository.save(application);
    }

    public Application update(UUID id, Application updated) {
        Application existing = repository.findById(id)
            .orElseThrow(() -> new NoSuchElementException("Application not found: " + id));

        existing.setCompany(updated.getCompany());
        existing.setRole(updated.getRole());
        existing.setLocation(updated.getLocation());
        existing.setJobUrl(updated.getJobUrl());
        existing.setStatus(updated.getStatus());
        existing.setAppliedDate(updated.getAppliedDate());
        existing.setNotes(updated.getNotes());
        existing.setSalary(updated.getSalary());

        return repository.save(existing);
    }

    public Application updateStatus(UUID id, ApplicationStatus status) {
        Application existing = repository.findById(id)
            .orElseThrow(() -> new NoSuchElementException("Application not found: " + id));
        existing.setStatus(status);
        return repository.save(existing);
    }

    public void delete(UUID id) {
        repository.deleteById(id);
    }

    public Application uploadFile(UUID id, MultipartFile file, String fileType) throws IOException {
        Application application = repository.findById(id)
            .orElseThrow(() -> new NoSuchElementException("Application not found: " + id));

        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
        Files.createDirectories(uploadPath);

        String originalFileName = file.getOriginalFilename();
        String extension = (originalFileName != null && originalFileName.contains("."))
            ? originalFileName.substring(originalFileName.lastIndexOf("."))
            : "";
        String storedFileName = id + "_" + fileType + "_" + System.currentTimeMillis() + extension;
        Path filePath = uploadPath.resolve(storedFileName);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        if ("resume".equalsIgnoreCase(fileType)) {
            application.setResumeFileName(originalFileName);
            application.setResumePath(storedFileName);
        } else if ("cover".equalsIgnoreCase(fileType)) {
            application.setCoverLetterFileName(originalFileName);
            application.setCoverLetterPath(storedFileName);
        }

        return repository.save(application);
    }

    public Path getFilePath(String storedFileName) {
        return Paths.get(uploadDir).toAbsolutePath().normalize().resolve(storedFileName);
    }

    public Map<String, Long> getStats() {
        Map<String, Long> stats = new LinkedHashMap<>();
        stats.put("total", repository.count());
        for (ApplicationStatus status : ApplicationStatus.values()) {
            stats.put(status.name().toLowerCase(), repository.countByStatus(status));
        }
        return stats;
    }
}
