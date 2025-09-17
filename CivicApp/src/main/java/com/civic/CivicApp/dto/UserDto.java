package com.civic.CivicApp.dto;

import com.civic.CivicApp.model.Role;
import lombok.Data;

@Data
public class UserDto {
    private Long id;
    private String name;
    private String email;
    private String password; // Only used for creation/password change
    private String department;
    private Role role;
}
