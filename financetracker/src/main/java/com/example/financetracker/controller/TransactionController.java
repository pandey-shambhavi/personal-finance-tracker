package com.example.financetracker.controller;

import com.example.financetracker.entity.Transaction;
import com.example.financetracker.entity.User;
import com.example.financetracker.repository.TransactionRepository;
import com.example.financetracker.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    public TransactionController(TransactionRepository transactionRepository, UserRepository userRepository){
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
    }

    @PostMapping
    public Transaction addTransaction(@RequestBody Transaction transaction, @RequestParam String username){
        User user = userRepository.findByUsername(username);
        transaction.setUser(user);
        return transactionRepository.save(transaction);
    }

    @GetMapping
    public List<Transaction> getTransactions(@RequestParam String username){
        User user = userRepository.findByUsername(username);
        return transactionRepository.findByUser(user);
    }

    @PutMapping("/{id}")
    public Transaction updateTransaction(@PathVariable Long id, @RequestBody Transaction updated){
        Transaction t = transactionRepository.findById(id).orElseThrow();
        t.setAmount(updated.getAmount());
        t.setCategory(updated.getCategory());
        t.setType(updated.getType());
        t.setDate(updated.getDate());
        return transactionRepository.save(t);
    }

    @DeleteMapping("/{id}")
    public String deleteTransaction(@PathVariable Long id){
        transactionRepository.deleteById(id);
        return "Deleted successfully";
    }
}
