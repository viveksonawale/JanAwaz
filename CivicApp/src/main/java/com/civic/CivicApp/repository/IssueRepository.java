package com.civic.CivicApp.repository;

import com.civic.CivicApp.model.Issue;
import com.civic.CivicApp.model.IssueStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface IssueRepository extends JpaRepository<Issue, Long>, JpaSpecificationExecutor<Issue> {

    // For Dashboard Stats
    long countByStatus(IssueStatus status);

    // For Dashboard Pie Chart
    @Query("SELECT i.status, COUNT(i) FROM Issue i GROUP BY i.status")
    List<Object[]> countByStatusGrouped();

    // For Dashboard Bar Chart
    @Query("SELECT i.department, i.priority, COUNT(i) FROM Issue i GROUP BY i.department, i.priority")
    List<Object[]> countByDepartmentAndPriorityGrouped();

    // For generating unique Issue IDs
    Optional<Issue> findTopByOrderByIdDesc();
}
