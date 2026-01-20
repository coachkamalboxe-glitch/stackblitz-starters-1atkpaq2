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
    premiereSeance: '',
    q1: '',
    q2: '',
    q3: '',
    date: '',
    heure: '',
    nom: '',
    prenom: '',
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
        premiereSeance: this.form.premiereSeance ? 'Oui' : 'Non',
        q1: this.form.q1 || 'Non renseigné',
        q2: this.form.q2 || 'Non renseigné',
        q3: this.form.q3 || 'Non renseigné',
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
