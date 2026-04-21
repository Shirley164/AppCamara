import { Component } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { App } from '@capacitor/app';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HomePage {

  photos: { image: string, date: string, caption: string }[] = [];

  constructor(private alertController: AlertController) {

    // 🔥 CASO 2: Android reinicia la app
    App.addListener('appRestoredResult', (data: any) => {
      this.processImage(data?.data);
    });
  }

  // 🔥 CASO 1: flujo normal
  async takePicture() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });

      this.processImage(image);

    } catch (error) {
      console.log('ERROR:', error);
    }
  }

  async processImage(image: any) {

    if (!image || !image.webPath) return;

    const alert = await this.alertController.create({
      header: 'Agregar descripción',
      inputs: [
        {
          name: 'caption',
          type: 'text',
          placeholder: 'Escribe una descripción'
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Guardar',
          handler: (data) => {

            this.photos.push({
              image: image.webPath,
              date: new Date().toLocaleDateString(),
              caption: data.caption || 'Sin descripción'
            });

          }
        }
      ]
    });

    await alert.present();
  }
}