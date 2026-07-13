package com.example.financetracker.controller;

import com.example.financetracker.dto.AuthRequest;
import com.example.financetracker.entity.User;
import com.example.financetracker.repository.UserRepository;
import com.example.financetracker.security.JwtUtil;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")

public class AuthController {
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthController(UserRepository userRepository, JwtUtil jwtUtil){
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
    }
    @PostMapping("/signup")
    public String signup(@RequestBody AuthRequest request){
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(encoder.encode(request.getPassword()));
        userRepository.save(user);
        return "User registered successfully.";
    }

    @PostMapping("/login")
    public String login(@RequestBody AuthRequest request){
        User user = userRepository.findByUsername(request.getUsername());
        if(user != null && encoder.matches(request.getPassword(), user.getPassword())){
            return jwtUtil.generateToken(user.getUsername());
        }
        return "Invalid credentials.";
    }
}
