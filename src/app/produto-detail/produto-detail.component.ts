import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, Location } from '@angular/common';  // <-- Location vem do @angular/common
import { OpenFoodService } from '../services/openfood.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produto-detail.component.html',
  styleUrls: ['./produto-detail.component.css']
})
export class ProdutoDetailComponent implements OnInit {
  product: any = null;
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private openFoodService: OpenFoodService,
    private location: Location   // <-- injetar aqui
  ) {}

  ngOnInit() {
    const code = this.route.snapshot.paramMap.get('code');
    if (code) {
      this.openFoodService.getProduct(code).subscribe({
        next: (data: any) => {
          this.product = data.product || null;
          this.loading = false;
        },
        error: () => {
          this.error = 'Erro ao carregar produto';
          this.loading = false;
        }
      });
    }
  }

  goBack() {
    this.location.back();   // <-- usa o histórico do browser
  }

  calculateHealthScore(product: any): number {
    if (!product || !product.nutriments) return 0;

    const sugar = product.nutriments.sugars_100g || 0;        
    const protein = product.nutriments.proteins_100g || 0;    
    const fiber = product.nutriments.fiber_100g || 0;         
    const satFat = product.nutriments['saturated-fat_100g'] || 0;

    let score = 10;

    if (sugar > 15) score -= 3;
    else if (sugar > 10) score -= 2;
    else if (sugar > 5) score -= 1;

    if (satFat > 10) score -= 2;
    else if (satFat > 5) score -= 1;

    if (protein > 10) score += 1;
    else if (protein < 5) score -= 1;

    if (fiber > 5) score += 1;
    else if (fiber < 2) score -= 1;

    if (score > 10) score = 10;
    if (score < 0) score = 0;

    return Math.round(score);
  }

  getRecommendation(product: any): string {
    const score = this.calculateHealthScore(product);

    if (score >= 8) {
      return `Excelente! Pontuação ${score}/10. Ótima escolha para sua meta diária de nutrientes.`;
    } else if (score >= 5) {
      return `Média. Pontuação ${score}/10. Considere combinar com alimentos mais ricos em proteína ou fibra.`;
    } else {
      return `Baixa pontuação (${score}/10). Substitua por uma opção mais saudável, como frutas frescas ou vegetais, para melhorar sua meta diária de nutrientes.`;
    }
  }
}
