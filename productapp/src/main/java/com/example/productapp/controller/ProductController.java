package com.example.productapp.controller;

import com.example.productapp.model.Product;
import com.example.productapp.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:4200")  // allow Angular to access this API
public class ProductController {

    @Autowired
    private ProductService service;

    // ---------- GET all ----------
    @GetMapping
    public List<Product> getAll() {
        return service.getAllProducts();
    }

    // ---------- GET by ID ----------
    @GetMapping("/{id}")
    public Product getOne(@PathVariable Long id) {
        return service.getProductById(id);
    }

    // ---------- CREATE ----------
    @PostMapping
    public Product create(@RequestBody Product product) {
        return service.createProduct(product);
    }

    // ---------- UPDATE ----------
    @PutMapping("/{id}")
    public Product update(@PathVariable Long id, @RequestBody Product product) {
        return service.updateProduct(id, product);
    }

    // ---------- DELETE ----------
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteProduct(id);
    }
}