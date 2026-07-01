package com.bellavista.controller;

import com.bellavista.dto.ContactDTO;
import com.bellavista.model.Contact;
import com.bellavista.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:3000")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @GetMapping
    public List<Contact> getAllContacts() {
        return contactService.getAllContacts();
    }

    @PostMapping
    public ResponseEntity<Contact> submitContact(@Valid @RequestBody ContactDTO dto) {
        return ResponseEntity.ok(contactService.saveContact(dto));
    }
}
