import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-register-success',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './register-success.component.html',
  styleUrls: ['./register-success.component.css']
})
export class RegisterSuccessComponent implements OnInit {
  registrationData: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const data = sessionStorage.getItem('registrationResponse');
    if (!data) {
      this.router.navigate(['/login']);
      return;
    }
    this.registrationData = JSON.parse(data);
  }

  downloadQRCode(): void {
    const link = document.createElement('a');
    link.href = this.registrationData.patient.qrCode;
    link.download = `QRCode-${this.registrationData.patient.id}.png`;
    link.click();
  }

  goToLogin(): void {
    sessionStorage.removeItem('registrationResponse');
    this.router.navigate(['/login']);
  }
}
