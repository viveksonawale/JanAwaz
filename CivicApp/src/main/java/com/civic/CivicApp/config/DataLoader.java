package com.civic.CivicApp.config;

import com.civic.CivicApp.model.*;
import com.civic.CivicApp.repository.IssueRepository;
import com.civic.CivicApp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;
    private final IssueRepository issueRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            loadUserData();
            loadIssueData();
        }
    }

    private void loadUserData() {
        User admin = User.builder()
                .name("Admin User")
                .email("admin@gmail.com")
                .password(passwordEncoder.encode("admin"))
                .department("IT")
                .role(Role.ADMIN)
                .build();

        User officer = User.builder()
                .name("Mr. Reddy")
                .email("reddy@municipal.gov")
                .password(passwordEncoder.encode("officer123"))
                .department("Water Supply")
                .role(Role.OFFICER_IN_CHARGE)
                .build();

        User staff = User.builder()
                .name("Ms. Priya")
                .email("priya@municipal.gov")
                .password(passwordEncoder.encode("staff123"))
                .department("Sanitation")
                .role(Role.STAFF)
                .build();

        userRepository.saveAll(List.of(admin, officer, staff));
        System.out.println("Loaded sample users.");
    }

    private void loadIssueData() {
        Issue issue1 = Issue.builder()
                .issueId("ISS-001")
                .details("Major pipeline leak at Main Street")
                .department("Water Supply")
                .status(IssueStatus.PENDING)
                .date(LocalDate.now().minusDays(2))
                .location("Main Street & 2nd Ave")
                .priority(IssuePriority.HIGH)
                .build();

        Issue issue2 = Issue.builder()
                .issueId("ISS-002")
                .details("Streetlight out at Park Entrance")
                .department("Electricity")
                .status(IssueStatus.IN_PROGRESS)
                .date(LocalDate.now().minusDays(1))
                .location("City Park")
                .priority(IssuePriority.MEDIUM)
                .build();

        Issue issue3 = Issue.builder()
                .issueId("ISS-003")
                .details("Waste collection missed on 4th Block")
                .department("Sanitation")
                .status(IssueStatus.RESOLVED)
                .date(LocalDate.now().minusDays(5))
                .location("4th Block, Sector B")
                .priority(IssuePriority.LOW)
                .build();

        Issue issue4 = Issue.builder()
                .issueId("ISS-004")
                .details("Pothole reported on Highway Exit")
                .department("Roads")
                .status(IssueStatus.PENDING)
                .date(LocalDate.now())
                .location("Highway Exit 2")
                .priority(IssuePriority.HIGH)
                .build();

        Issue issue5 = Issue.builder()
                .issueId("ISS-005")
                .details("Broken valve in water supply line")
                .department("Water Supply")
                .status(IssueStatus.IN_PROGRESS)
                .date(LocalDate.now().minusDays(1))
                .location("Sector C")
                .priority(IssuePriority.MEDIUM)
                .build();

        issueRepository.saveAll(List.of(issue1, issue2, issue3, issue4, issue5));
        System.out.println("Loaded sample issues.");
    }
}