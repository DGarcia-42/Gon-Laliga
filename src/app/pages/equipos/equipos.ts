import { Component } from '@angular/core';

interface Equipo {
  nombre: string;
  ciudad: string;
  estadio: string;
  fundacion: string;
  clubMatriz: string;
  categoria: string;
  logo?: string;
}

@Component({
  selector: 'app-equipos',
  imports: [],
  templateUrl: './equipos.html',
  styleUrl: './equipos.scss'
})
export class Equipos {
  protected equipos: Equipo[] = [
    {
      nombre: 'Real Madrid Castilla',
      ciudad: 'Madrid',
      estadio: 'Alfredo Di St\u00E9fano',
      fundacion: '1930',
      clubMatriz: 'Real Madrid CF',
      categoria: 'Filial',
      logo: '/equipos/real-madrid.jpg'
    },
    {
      nombre: 'FC Barcelona Atl\u00E8tic',
      ciudad: 'Barcelona',
      estadio: 'Estadi Johan Cruyff',
      fundacion: '1970',
      clubMatriz: 'FC Barcelona',
      categoria: 'Filial',
      logo: '/equipos/barcelona.jpg'
    },
    {
      nombre: 'Atl\u00E9tico de Madrid B',
      ciudad: 'Madrid',
      estadio: 'Cerro del Espino',
      fundacion: '1964',
      clubMatriz: 'Atl\u00E9tico de Madrid',
      categoria: 'Filial',
      logo: '/equipos/atletico.jpg'
    },
    {
      nombre: 'Athletic Club B',
      ciudad: 'Bilbao',
      estadio: 'Lezama',
      fundacion: '1964',
      clubMatriz: 'Athletic Club',
      categoria: 'Filial',
      logo: '/equipos/athletic.jpg'
    },
    {
      nombre: 'Real Sociedad B',
      ciudad: 'San Sebasti\u00E1n',
      estadio: 'Zubieta',
      fundacion: '1960',
      clubMatriz: 'Real Sociedad',
      categoria: 'Filial',
      logo: '/equipos/real-sociedad.jpg'
    },
    {
      nombre: 'Real Betis Deportivo',
      ciudad: 'Sevilla',
      estadio: 'Ciudad Deportiva Luis del Sol',
      fundacion: '1958',
      clubMatriz: 'Real Betis',
      categoria: 'Filial'
    },
    {
      nombre: 'Villarreal B',
      ciudad: 'Villarreal',
      estadio: 'Mini Estadi',
      fundacion: '1946',
      clubMatriz: 'Villarreal CF',
      categoria: 'Filial'
    },
    {
      nombre: 'Sevilla Atl\u00E9tico',
      ciudad: 'Sevilla',
      estadio: 'Jes\u00FAs Navas',
      fundacion: '1958',
      clubMatriz: 'Sevilla FC',
      categoria: 'Filial'
    },
    {
      nombre: 'Valencia Mestalla',
      ciudad: 'Valencia',
      estadio: 'Ciudad Deportiva de Paterna',
      fundacion: '1944',
      clubMatriz: 'Valencia CF',
      categoria: 'Filial',
      logo: '/equipos/valencia.jpg'
    },
    {
      nombre: 'RC Celta B',
      ciudad: 'Vigo',
      estadio: 'Ciudad Deportiva Afouteza',
      fundacion: '1948',
      clubMatriz: 'RC Celta de Vigo',
      categoria: 'Filial',
      logo: '/equipos/celta.jpg'
    },
    {
      nombre: 'RCD Espanyol B',
      ciudad: 'Barcelona',
      estadio: 'Ciudad Deportiva Dani Jarque',
      fundacion: '1960',
      clubMatriz: 'RCD Espanyol',
      categoria: 'Filial'
    },
    {
      nombre: 'Deportivo Fabril',
      ciudad: 'A Coru\u00F1a',
      estadio: 'Ciudad Deportiva de Abegondo',
      fundacion: '1929',
      clubMatriz: 'RC Deportivo',
      categoria: 'Filial'
    },
    {
      nombre: 'Osasuna Promesas',
      ciudad: 'Pamplona',
      estadio: 'Tajonar',
      fundacion: '1962',
      clubMatriz: 'CA Osasuna',
      categoria: 'Filial',
      logo: '/equipos/osasuna.jpg'
    }
  ];
}
