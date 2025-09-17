package com.civic.CivicApp.dto;

import com.civic.CivicApp.model.IssuePriority;
import com.civic.CivicApp.model.IssueStatus;
import lombok.Data;

import java.time.LocalDate;

@Data
public class IssueDto {
    private Long id;
    private String issueId;
    private String details;
    private String department;
    private IssueStatus status;
    private LocalDate date;
    private String location;
    private IssuePriority priority;
}
