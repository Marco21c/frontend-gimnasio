import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnunciosService } from 'src/app/services/anuncios/anuncios.service';

@Component({
  selector: 'app-anuncios',
  templateUrl: './anuncios.component.html',
  styleUrls: ['./anuncios.component.css']
})
export class AnunciosComponent implements OnInit {

  message!:string;
  imagenUrl!:string;
  anuncios:Array<any> = new Array<any>();
  constructor(private anunciosService: AnunciosService, private router: Router,
              private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.cargarAnuncios();
  }

  publicar(){
    this.anunciosService.postearAnuncioFB(this.message).subscribe(
      result => {
        console.log(result);
        alert("Anuncio posteado con exito");
        this.router.navigate(["anuncios"]);
      },
      error => {
        console.log(error);
      }
    );
  }
  publicarConImg(){
    this.anunciosService.postearAnuncioImgFB(this.message, this.imagenUrl).subscribe(
      result => {
        console.log(result);
        //TODO: quitar el alert y reeplazarlo
        alert("Anuncio posteado con exito");
        this.router.navigate(["anuncios"]);
      },
      error => {
        console.log(error);
      }
    );
  }

  cargarAnuncios(){
    this.anunciosService.getAnunciosFB().subscribe(
      result => {
        console.log(result.data);
        this.anuncios = result.data;
      },
      error => {
        console.log(error);
      }
    );
  }

}
