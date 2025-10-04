// File: src/main/java/com/blog/demo/model/Post.java
package com.blog.demo.model; // <-- This line must match the folder

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "posts")
public class Post {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    
    @Lob
    private String content;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User author;
    
    private LocalDateTime createdAt = LocalDateTime.now();
}