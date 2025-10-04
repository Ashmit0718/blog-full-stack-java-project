// File: src/main/java/com/blog/demo/service/PostService.java
package com.blog.demo.service;

import com.blog.demo.model.Post;
import com.blog.demo.model.User;
import com.blog.demo.repository.PostRepository;
import com.blog.demo.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; // Import this

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional; // Import this

@Service
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public PostService(PostRepository postRepository, UserRepository userRepository) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }

    public List<Post> findAll() {
        return postRepository.findAll();
    }
    
    // NEW METHOD
    public Optional<Post> findById(Long id) {
        return postRepository.findById(id);
    }

    public Post save(Post post) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        post.setAuthor(user);
        post.setCreatedAt(LocalDateTime.now());
        return postRepository.save(post);
    }

    // NEW METHOD
    @Transactional
    public Post update(Long id, Post postDetails) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!post.getAuthor().getUsername().equals(currentUsername)) {
            throw new RuntimeException("You are not authorized to edit this post");
        }

        post.setTitle(postDetails.getTitle());
        post.setContent(postDetails.getContent());
        return postRepository.save(post);
    }

    // NEW METHOD
    public void deleteById(Long id) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        
        String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!post.getAuthor().getUsername().equals(currentUsername)) {
            throw new RuntimeException("You are not authorized to delete this post");
        }
        
        postRepository.deleteById(id);
    }
}