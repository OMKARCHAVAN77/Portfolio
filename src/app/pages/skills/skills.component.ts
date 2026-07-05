import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {

  skills = [
    { name: 'Angular', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'JavaScript', level: 90 },
    { name: 'HTML', level: 95 },
    { name: 'CSS', level: 80 },
    { name: 'Git', level: 85 },
    { name: 'Docker', level: 70 },
    { name: 'Jenkins', level: 60 },
    { name: 'Kubernetes', level: 50 }
  ];

}