package com.civic.CivicApp.controller;

import com.civic.CivicApp.dto.IssueDto;
import com.civic.CivicApp.model.Issue;
import com.civic.CivicApp.service.IssueService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/issues")
@RequiredArgsConstructor
public class IssueController {

    private final IssueService issueService;

    @GetMapping
    public ResponseEntity<List<Issue>> getAllIssues(
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String status) {
        return ResponseEntity.ok(issueService.getAllIssues(department, status));
    }

    @PostMapping
    public ResponseEntity<Issue> createIssue(@RequestBody IssueDto issueDto) {
        return new ResponseEntity<>(issueService.createIssue(issueDto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Issue> updateIssue(@PathVariable Long id, @RequestBody IssueDto issueDto) {
        return ResponseEntity.ok(issueService.updateIssue(id, issueDto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Void> deleteIssue(@PathVariable Long id) {
        issueService.deleteIssue(id);
        return ResponseEntity.noContent().build();
    }
}
