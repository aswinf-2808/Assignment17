import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {

  name = "Aswin";
  age = 21;
  imageUrl = "https://www.kindpng.com/picc/m/34-343936_transparent-student-logo-png-png-download.png";
  message = "";

  showMessage() {
    this.message = "Button Clicked!";
  }
}