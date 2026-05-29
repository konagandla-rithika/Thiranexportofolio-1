package com.konag.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "projects")
public class Project {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String title;
  @Column(length = 2000)
  private String description;
  private String technologies;
  private String github;
  private String demo;

  public Project(){}

  public Long getId(){ return id; }
  public void setId(Long id){ this.id = id; }
  public String getTitle(){ return title; }
  public void setTitle(String title){ this.title = title; }
  public String getDescription(){ return description; }
  public void setDescription(String description){ this.description = description; }
  public String getTechnologies(){ return technologies; }
  public void setTechnologies(String technologies){ this.technologies = technologies; }
  public String getGithub(){ return github; }
  public void setGithub(String github){ this.github = github; }
  public String getDemo(){ return demo; }
  public void setDemo(String demo){ this.demo = demo; }
}
