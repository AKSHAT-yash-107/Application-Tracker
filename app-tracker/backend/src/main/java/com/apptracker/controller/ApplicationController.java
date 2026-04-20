package com.apptracker.controller;

import com.apptracker.model.Application;
import com.apptracker.model.ApplicationStatus;
import com.apptracker.service.ApplicationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Path;
import java.util.*;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ApplicationController {

    @Autowired
    private ApplicationService service;

    @GetMapping
    public ResponseEntity<List<Application>> getAll(
            @RequestParam(required = false) ApplicationStatus status,
            @RequestParam(required = false) String search) {
        List<Application> result;
        if (search != null && !search.isBlank()) {
            result = service.search(search);
        } else if (status != null) {
            result = service.getByStatus(status);
        } else {
            result = service.getAll();
        }
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Application> getById(@PathVariable UUID id) {
        return service.getById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    @GetMapping("/api/test")
    public String test() {
        return "Backend working";
    }

    @PostMapping
    public ResponseEntity<Application> create(@Valid @RequestBody Application application) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(application));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Application> update(@PathVariable UUID id, @Valid @RequestBody Application application) {
        try {
            return ResponseEntity.ok(service.update(id, application));
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Application> updateStatus(
            @PathVariable UUID id,
            @RequestParam ApplicationStatus status) {
        try {
            return ResponseEntity.ok(service.updateStatus(id, status));
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/upload")
    public ResponseEntity<Application> uploadFile(
            @PathVariable UUID id,
            @RequestParam("file") MultipartFile file,
            @RequestParam(defaultValue = "resume") String fileType) {
        try {
            return ResponseEntity.ok(service.uploadFile(id, file, fileType));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/download/{storedFileName}")
    public ResponseEntity<Resource> downloadFile(@PathVariable String storedFileName) {
        try {
            Path filePath = service.getFilePath(storedFileName);
            Resource resource = new UrlResource(filePath.toUri());
            if (!resource.exists()) return ResponseEntity.notFound().build();

            return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resource.getFilename() + "\"")
                .body(resource);
        } catch (MalformedURLException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Long>> getStats() {
        return ResponseEntity.ok(service.getStats());
    }
}
