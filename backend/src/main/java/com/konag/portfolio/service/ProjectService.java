package com.konag.portfolio.service;

import com.konag.portfolio.entity.Project;
import com.konag.portfolio.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {
  private final ProjectRepository repo;
  public ProjectService(ProjectRepository repo){ this.repo = repo; }

  public List<Project> findAll(){ return repo.findAll(); }
  public Optional<Project> findById(Long id){ return repo.findById(id); }
  public Project save(Project p){ return repo.save(p); }
  public void delete(Long id){ repo.deleteById(id); }
}
