import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Restaurante {
  id: string;
  nome: string;
  tipo: 'refeicao' | 'lanche' | 'doce';
  bairro: string;
  latitude: number;
  longitude: number;
  distancia?: number;
  imagem?: string;
  tempo?: string;
  site: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './lanches.component.html',
  styleUrls: ['./lanches.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class LanchesComponent {
  restaurantes: Restaurante[] = [
    { id: '1', nome: 'Restaurante Sabor Carioca', tipo: 'refeicao', bairro: 'Copacabana', latitude: -22.9711, longitude: -43.1822, imagem: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80', tempo: '25-35 min', site: 'https://restaurantesaborcarioca.com.br' },
    { id: '2', nome: 'Lanches do Zé', tipo: 'lanche', bairro: 'Botafogo', latitude: -22.9519, longitude: -43.1869, imagem: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80', tempo: '20-30 min', site: 'https://lanchesdoze.com.br' },
    { id: '3', nome: 'Doces da Lapa', tipo: 'doce', bairro: 'Lapa', latitude: -22.9121, longitude: -43.1787, imagem: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80', tempo: '15-25 min', site: 'https://docesdalapa.com.br' },
    { id: '4', nome: 'Burguer da Barra', tipo: 'lanche', bairro: 'Barra da Tijuca', latitude: -22.9997, longitude: -43.3659, imagem: 'https://images.unsplash.com/photo-1464306076886-debede6bbf09?auto=format&fit=crop&w=400&q=80', tempo: '30-40 min', site: 'https://burguerdabarra.com.br' },
    { id: '5', nome: 'Comida Caseira', tipo: 'refeicao', bairro: 'Tijuca', latitude: -22.9281, longitude: -43.2321, imagem: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', tempo: '20-30 min', site: 'https://comidacaseira.com.br' },
    { id: '6', nome: 'Delícias do Centro', tipo: 'doce', bairro: 'Centro', latitude: -22.9035, longitude: -43.2096, imagem: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', tempo: '15-25 min', site: 'https://deliciasdocentro.com.br' },
    { id: '7', nome: 'Pizza Paulista', tipo: 'lanche', bairro: 'Paulista', latitude: -23.5614, longitude: -46.6559, imagem: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=400&q=80', tempo: '25-35 min', site: 'https://pizzapaulista.com.br' },
    { id: '8', nome: 'Sushi Express', tipo: 'refeicao', bairro: 'Moema', latitude: -23.6097, longitude: -46.6612, imagem: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', tempo: '30-40 min', site: 'https://sushiexpress.com.br' },
    { id: '9', nome: 'Veggie Life', tipo: 'refeicao', bairro: 'Jardins', latitude: -23.5662, longitude: -46.6506, imagem: 'https://images.unsplash.com/photo-1464306076886-debede6bbf09?auto=format&fit=crop&w=400&q=80', tempo: '20-30 min', site: 'https://veggielife.com.br' },
    { id: '10', nome: 'Padaria do Pão', tipo: 'doce', bairro: 'Pinheiros', latitude: -23.5678, longitude: -46.6936, imagem: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80', tempo: '15-25 min', site: 'https://padariadopao.com.br' },
    { id: '11', nome: 'Churrasco do Sul', tipo: 'refeicao', bairro: 'Centro', latitude: -22.9035, longitude: -43.2096, imagem: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', tempo: '35-45 min', site: 'https://churrascodosul.com.br' },
    { id: '12', nome: 'Sorveteria Gelada', tipo: 'doce', bairro: 'Copacabana', latitude: -22.9711, longitude: -43.1822, imagem: 'https://images.unsplash.com/photo-1464306076886-debede6bbf09?auto=format&fit=crop&w=400&q=80', tempo: '10-20 min', site: 'https://sorveteriagelada.com.br' },
    { id: '13', nome: 'Sanduba Express', tipo: 'lanche', bairro: 'Botafogo', latitude: -22.9519, longitude: -43.1869, imagem: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80', tempo: '15-25 min', site: 'https://sandubaexpress.com.br' },
    { id: '14', nome: 'Café da Esquina', tipo: 'doce', bairro: 'Barra da Tijuca', latitude: -22.9997, longitude: -43.3659, imagem: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80', tempo: '10-20 min', site: 'https://cafedaesquina.com.br' },
    { id: '15', nome: 'Temaki House', tipo: 'refeicao', bairro: 'Moema', latitude: -23.6097, longitude: -46.6612, imagem: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', tempo: '25-35 min', site: 'https://temakihouse.com.br' },
    { id: '16', nome: 'Hamburgueria 24h', tipo: 'lanche', bairro: 'Paulista', latitude: -23.5614, longitude: -46.6559, imagem: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=400&q=80', tempo: '20-30 min', site: 'https://hamburgueria24h.com.br' },
    { id: '17', nome: 'Bolo da Vovó', tipo: 'doce', bairro: 'Jardins', latitude: -23.5662, longitude: -46.6506, imagem: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80', tempo: '10-20 min', site: 'https://bolodavovo.com.br' },
    { id: '18', nome: 'Risoto & Cia', tipo: 'refeicao', bairro: 'Pinheiros', latitude: -23.5678, longitude: -46.6936, imagem: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', tempo: '30-40 min', site: 'https://risotoecia.com.br' }
  ];

  busca: string = '';
  bairroSelecionado: string = '';
  tipoSelecionado: string = '';

  // Para localização (opcional):
  userLat: number | null = null;
  userLng: number | null = null;

  get tipos() {
    return Array.from(new Set(this.restaurantes.map(r => r.tipo)));
  }

  get bairros() {
    return Array.from(new Set(this.restaurantes.map(r => r.bairro)));
  }

  get restaurantesFiltrados() {
    return this.restaurantes.filter(r =>
      (!this.tipoSelecionado || r.tipo === this.tipoSelecionado) &&
      (!this.bairroSelecionado || r.bairro === this.bairroSelecionado) &&
      (!this.busca || r.nome.toLowerCase().includes(this.busca.toLowerCase()))
    );
  }

  fazerPedido(restaurante: Restaurante) {
    const query = encodeURIComponent(`${restaurante.nome} ${restaurante.bairro}`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
  }

  // Exemplo de método para atualizar distâncias (opcional)
  atualizarDistancias() {
    if (this.userLat !== null && this.userLng !== null) {
      this.restaurantes.forEach((restaurante: Restaurante) => {
        restaurante.distancia = this.calcularDistancia(
          this.userLat!,
          this.userLng!,
          restaurante.latitude,
          restaurante.longitude
        );
      });
    }
  }

  // Exemplo de cálculo de distância (opcional)
  calcularDistancia(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return Math.round(R * c * 10) / 10;
  }
}
