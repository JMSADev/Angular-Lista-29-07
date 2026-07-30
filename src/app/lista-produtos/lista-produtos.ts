import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Item } from './Item';

@Component({
  selector: 'app-lista-produtos',
  imports: [FormsModule],
  templateUrl: './lista-produtos.html',
  styleUrl: './lista-produtos.css',
})
export class ListaProdutos {
  descricao_produto: string = ''
  valor_unitario: number = 0.0
  listaItens : Item[] = []

  addItem() {
    //Instancia da classe item passando os parametros do construtor
    // let item = new Item(this.descricao_produto,this.valor_unitario)

    let item = new Item()
    item.idProduto = this.listaItens.length + 1
    item.descricaoProduto = this.descricao_produto
    item.valorUnitario = this.valor_unitario

    //adicionando objeto Item ao Array listaItens
    this.listaItens.push(item)

    //Limpando as propriedades da classe
    this.descricao_produto = ''
    this.valor_unitario = 0.0
  }

  limparLista() {
    this.listaItens = []
  }
}