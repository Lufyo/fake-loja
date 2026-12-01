// RESPONSÁVEL: Pessoa 5 (blocos de renderização)
//
// Seção "Produtos relacionados" da página Detalhes.
// O código deste componente só é baixado quando a seção entra na tela: quem faz isso é o bloco
// @defer (on viewport), em pages/detalhes/detalhes.page.html.
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Produto } from '../../models/produto.model';
import { PrecoPipe } from '../../pipes/preco.pipe';
import { ResumoPipe } from '../../pipes/resumo.pipe';
import { ProdutosService } from '../../services/produtos.service';

type Estado = 'carregando' | 'erro' | 'pronto';

@Component({
  selector: 'app-relacionados',
  templateUrl: './relacionados.component.html',
  styleUrl: './relacionados.component.scss',
  imports: [RouterLink, PrecoPipe, ResumoPipe],
})
export class RelacionadosComponent implements OnInit {
  private produtosService = inject(ProdutosService);

  // produto que está aberto na página Detalhes
  produto = input.required<Produto>();

  relacionados = signal<Produto[]>([]);
  estado = signal<Estado>('carregando');

  ngOnInit(): void {
    const atual = this.produto();

    this.produtosService.listarPorCategoria(atual.category).subscribe({
      next: (lista) => {
        // até 4 produtos da mesma categoria, sem repetir o que já está aberto
        this.relacionados.set(lista.filter((p) => p.id !== atual.id).slice(0, 4));
        this.estado.set('pronto');
      },
      error: () => this.estado.set('erro'),
    });
  }
}
