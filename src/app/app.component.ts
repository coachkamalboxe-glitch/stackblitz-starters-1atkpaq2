import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import emailjs from 'emailjs-com';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  form = {
    lieu: '',
    typeSeance: '',
    binomeOption: '',
    date: '',
    email: '',
    instagram: ''
  };
  
  envoyer() {
    emailjs.send(
      'service_kamal_boxe',
      'template_94qisou',
      {
        ...this.form,
        typeSeance: this.form.typeSeance || 'Non applicable',
        binomeOption: this.form.binomeOption || 'Non applicable',
        instagram: this.form.instagram || 'Non renseigné'
      },
      'BP_cLIFwELnVel0v_'
    ).then(() => {
      alert('Réservation envoyée 💪🥊');
    }).catch(err => {
      console.error(err);
      alert('Erreur lors de l’envoi');
    });
  }  
}
