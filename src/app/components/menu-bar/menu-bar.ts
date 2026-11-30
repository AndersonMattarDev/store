import { Component } from '@angular/core';
import { MenuBarItem } from './menu-bar-item/menu-bar-item';

@Component({
	imports: [MenuBarItem],
	selector: 'app-menu-bar',
	styleUrl: './menu-bar.css',
	templateUrl: './menu-bar.html',
})
export class MenuBarComponent {
	protected isMenuOpen = false;

	protected toggleMenu(): void {
		this.isMenuOpen = !this.isMenuOpen;
	}

	protected closeMenu(): void {
		this.isMenuOpen = false;
	}
}
