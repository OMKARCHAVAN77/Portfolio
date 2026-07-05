import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {

  projects = [
    {
      title: 'DevOps Portfolio',
      icon: '🚀',
      description:
        'A modern Angular portfolio integrated with Docker, Jenkins and Kubernetes.',
      technologies: ['Angular 19', 'Docker', 'Jenkins', 'Kubernetes'],
      github: '#',
      demo: 'portfolio-sigma-bay-31.vercel.app'
    },
    {
      title: 'FindFood',
      icon: '🍔',
      description:
        'A responsive food ordering application developed using Angular.',
      technologies: ['Angular', 'TypeScript', 'HTML', 'CSS','BOOSTSTRAP'],
      github: '#',
      demo: 'https://messapp-mu.vercel.app'
    }
  ];

}