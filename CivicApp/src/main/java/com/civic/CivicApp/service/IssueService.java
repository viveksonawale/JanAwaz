package com.civic.CivicApp.service;

import com.civic.CivicApp.dto.IssueDto;
import com.civic.CivicApp.model.Issue;
import com.civic.CivicApp.model.IssueStatus;
import com.civic.CivicApp.repository.IssueRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class IssueService {

    private final IssueRepository issueRepository;

    public List<Issue> getAllIssues(String department, String status) {
        Specification<Issue> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (department != null && !department.isEmpty()) {
                predicates.add(cb.equal(root.get("department"), department));
            }
            if (status != null && !status.isEmpty()) {
                try {
                    IssueStatus issueStatus = IssueStatus.valueOf(status.toUpperCase());
                    predicates.add(cb.equal(root.get("status"), issueStatus));
                } catch (IllegalArgumentException e) {
                    // Ignore invalid status
                }
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        return issueRepository.findAll(spec);
    }

    public Issue getIssueById(Long id) {
        return issueRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Issue not found with id: " + id));
    }

    public Issue createIssue(IssueDto issueDto) {
        Issue issue = Issue.builder()
                .issueId(generateNextIssueId())
                .details(issueDto.getDetails())
                .department(issueDto.getDepartment())
                .status(issueDto.getStatus() != null ? issueDto.getStatus() : IssueStatus.PENDING)
                .date(issueDto.getDate() != null ? issueDto.getDate() : LocalDate.now())
                .location(issueDto.getLocation())
                .priority(issueDto.getPriority())
                .build();
        return issueRepository.save(issue);
    }

    private String generateNextIssueId() {
        Optional<Issue> lastIssue = issueRepository.findTopByOrderByIdDesc();
        if (lastIssue.isPresent()) {
            String lastId = lastIssue.get().getIssueId();
            int nextNum = Integer.parseInt(lastId.split("-")[1]) + 1;
            return String.format("ISS-%03d", nextNum);
        } else {
            return "ISS-001";
        }
    }

    public Issue updateIssue(Long id, IssueDto issueDto) {
        Issue existingIssue = getIssueById(id);
        existingIssue.setDetails(issueDto.getDetails());
        existingIssue.setDepartment(issueDto.getDepartment());
        existingIssue.setStatus(issueDto.getStatus());
        existingIssue.setLocation(issueDto.getLocation());
        existingIssue.setPriority(issueDto.getPriority());
        existingIssue.setDate(issueDto.getDate()); // Allow date update
        return issueRepository.save(existingIssue);
    }

    public void deleteIssue(Long id) {
        if (!issueRepository.existsById(id)) {
            throw new EntityNotFoundException("Issue not found with id: " + id);
        }
        issueRepository.deleteById(id);
    }
}