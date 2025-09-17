package com.civic.CivicApp.service;

import com.civic.CivicApp.dto.DashboardOverviewDto;
import com.civic.CivicApp.model.IssuePriority;
import com.civic.CivicApp.model.IssueStatus;
import com.civic.CivicApp.repository.IssueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.EnumMap;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final IssueRepository issueRepository;

    public DashboardOverviewDto getOverview() {
        // 1. Get total counts
        long total = issueRepository.count();
        long pending = issueRepository.countByStatus(IssueStatus.PENDING);
        long inProgress = issueRepository.countByStatus(IssueStatus.IN_PROGRESS);
        long resolved = issueRepository.countByStatus(IssueStatus.RESOLVED);

        // 2. Get data for Pie Chart
        List<Object[]> statusCounts = issueRepository.countByStatusGrouped();
        Map<IssueStatus, Long> issuesByStatus = new EnumMap<>(IssueStatus.class);
        for (Object[] result : statusCounts) {
            issuesByStatus.put((IssueStatus) result[0], (Long) result[1]);
        }
        // Ensure all statuses are present, even if count is 0
        for (IssueStatus status : IssueStatus.values()) {
            issuesByStatus.putIfAbsent(status, 0L);
        }

        // 3. Get data for Bar Chart
        List<Object[]> deptPriorityCounts = issueRepository.countByDepartmentAndPriorityGrouped();
        Map<String, Map<IssuePriority, Long>> issuesByDeptAndPriority = new HashMap<>();
        for (Object[] result : deptPriorityCounts) {
            String department = (String) result[0];
            IssuePriority priority = (IssuePriority) result[1];
            Long count = (Long) result[2];

            issuesByDeptAndPriority.putIfAbsent(department, new EnumMap<>(IssuePriority.class));
            Map<IssuePriority, Long> priorityMap = issuesByDeptAndPriority.get(department);
            priorityMap.put(priority, count);
        }

        // Ensure all priorities are present for each department, even if count is 0
        issuesByDeptAndPriority.values().forEach(priorityMap -> {
            for (IssuePriority priority : IssuePriority.values()) {
                priorityMap.putIfAbsent(priority, 0L);
            }
        });


        // 4. Build and return DTO
        return DashboardOverviewDto.builder()
                .totalIssues(total)
                .pendingIssues(pending)
                .inProgressIssues(inProgress)
                .resolvedIssues(resolved)
                .issuesByStatus(issuesByStatus)
                .issuesByDepartmentAndPriority(issuesByDeptAndPriority)
                .build();
    }
}
