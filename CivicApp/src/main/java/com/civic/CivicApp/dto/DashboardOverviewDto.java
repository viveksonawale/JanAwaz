package com.civic.CivicApp.dto;

import com.civic.CivicApp.model.IssuePriority;
import com.civic.CivicApp.model.IssueStatus;
import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Data
@Builder
public class DashboardOverviewDto {
    private long totalIssues;
    private long pendingIssues;
    private long inProgressIssues;
    private long resolvedIssues;
    private Map<IssueStatus, Long> issuesByStatus; // For Pie Chart
    private Map<String, Map<IssuePriority, Long>> issuesByDepartmentAndPriority; // For Bar Chart
}
