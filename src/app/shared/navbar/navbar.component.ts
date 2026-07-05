import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {

  isDarkMode = false;

  ngOnInit(): void {
    this.loadTheme();
  }

  loadTheme(): void {

    const savedTheme = localStorage.getItem('theme');

    this.isDarkMode = savedTheme === 'dark';

    document.body.classList.toggle('dark-theme', this.isDarkMode);

  }

  toggleTheme(): void {

    this.isDarkMode = !this.isDarkMode;

    document.body.classList.toggle('dark-theme', this.isDarkMode);

    localStorage.setItem(
      'theme',
      this.isDarkMode ? 'dark' : 'light'
    );

  }

}