import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OpenFoodService } from '../services/openfood.service';
import { RouterModule } from '@angular/router';
import { PageHeaderComponent } from '../page-header/page-header.component';

@Component({
  selector: 'app-openfood',
  standalone: true,
  imports: [CommonModule, RouterModule, PageHeaderComponent],
  templateUrl: './openfood.component.html',
  styleUrls: ['./openfood.component.css']
})
export class OpenfoodComponent {
  query = '';
  results: any[] = [];
  loading = false;
  error: string | null = null;

  constructor(private openFoodService: OpenFoodService) {}

  search() {
    if (!this.query.trim()) return;

    this.loading = true;
    this.error = null;

    this.openFoodService.searchFood(this.query).subscribe({
      next: (data: any) => {
        this.results = data.products || [];
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao pesquisar alimentos';
        this.loading = false;
      }
    });
  }

  showDetail(code: string) {
    console.log('Ver detalhe do produto', code);
  }
  calculateHealthScore(product: any): number {
  if (!product || !product.nutriments) return 0;

  const sugar = product.nutriments.sugars_100g || 0;        // quanto menor, melhor
  const protein = product.nutriments.proteins_100g || 0;    // quanto maior, melhor
  const fiber = product.nutriments.fiber_100g || 0;         // quanto maior, melhor
  const satFat = product.nutriments['saturated-fat_100g'] || 0; // quanto menor, melhor

  // Escala simples 0 a 10
  let score = 10;

  // Penaliza açúcar alto
  if (sugar > 15) score -= 3;
  else if (sugar > 10) score -= 2;
  else if (sugar > 5) score -= 1;

  // Penaliza gordura saturada alta
  if (satFat > 10) score -= 2;
  else if (satFat > 5) score -= 1;

  // Benefício de proteína
  if (protein > 10) score += 1;
  else if (protein < 5) score -= 1;

  // Benefício de fibra
  if (fiber > 5) score += 1;
  else if (fiber < 2) score -= 1;

  // Garantir que a pontuação fique entre 0 e 10
  if (score > 10) score = 10;
  if (score < 0) score = 0;

  return Math.round(score);
}

getRecommendation(product: any): string {
  const score = this.calculateHealthScore(product);

  if (score >= 8) return `Excelente! Pontuação ${score}/10. Ótima escolha para sua meta diária de nutrientes.`;
  if (score >= 5) return `Média. Pontuação ${score}/10. Considere combinar com alimentos mais ricos em proteína ou fibra.`;
  return `Baixa pontuação (${score}/10). Substitua por uma opção mais saudável, como frutas frescas ou vegetais, para melhorar sua meta diária de nutrientes.`;
}

}

