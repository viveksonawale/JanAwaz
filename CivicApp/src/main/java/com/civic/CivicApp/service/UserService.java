package com.civic.CivicApp.service;


import com.civic.CivicApp.dto.UserDto;
import com.civic.CivicApp.model.User;
import com.civic.CivicApp.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public List<User> getAllUsers(String search) {
        if (search != null && !search.isEmpty()) {
            return userRepository.findByNameContainingIgnoreCase(search);
        }
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("User not found with id: " + id));
    }

    public User createUser(UserDto userDto) {
        User user = User.builder()
                .name(userDto.getName())
                .email(userDto.getEmail())
                .password(passwordEncoder.encode(userDto.getPassword()))
                .department(userDto.getDepartment())
                .role(userDto.getRole())
                .build();
        return userRepository.save(user);
    }

    public User updateUser(Long id, UserDto userDto) {
        User existingUser = getUserById(id);
        existingUser.setName(userDto.getName());
        existingUser.setEmail(userDto.getEmail());
        existingUser.setDepartment(userDto.getDepartment());
        existingUser.setRole(userDto.getRole());

        // Only update password if a new one is provided
        if (userDto.getPassword() != null && !userDto.getPassword().isEmpty()) {
            existingUser.setPassword(passwordEncoder.encode(userDto.getPassword()));
        }

        return userRepository.save(existingUser);
    }

    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new EntityNotFoundException("User not found with id: " + id);
        }
        userRepository.deleteById(id);
    }
}
