import { Component, Input } from '@angular/core';
import { UpperCasePipe, TitleCasePipe } from '@angular/common';

@Component({
	imports: [TitleCasePipe],
	selector: 'app-card-label',
	styleUrl: './card-label.css',
	templateUrl: './card-label.html',
})
export class CardLabel {
	@Input()
	gameLabel: string = '';
}
