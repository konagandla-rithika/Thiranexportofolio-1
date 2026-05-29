package com.konag.portfolio.controller;

import com.konag.portfolio.entity.Project;
import com.konag.portfolio.service.ProjectService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "*")
public class ProjectController {
  private final ProjectService service;
  public ProjectController(ProjectService service){ this.service = service; }

  @GetMapping
  public List<Project> all(){ return service.findAll(); }

  @PostMapping
  public ResponseEntity<Project> add(@RequestBody Project p){
    Project saved = service.save(p);
    return ResponseEntity.created(URI.create("/api/projects/" + saved.getId())).body(saved);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id){
    service.delete(id);
    return ResponseEntity.noContent().build();
  }
}
