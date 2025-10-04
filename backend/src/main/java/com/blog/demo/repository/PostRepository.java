// File: backend/src/main/java/com/blog/demo/repository/PostRepository.java
package com.blog.demo.repository;

import com.blog.demo.model.Post;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostRepository extends JpaRepository<Post, Long> {}