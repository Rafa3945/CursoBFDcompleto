import {localStorage} from './localStorage.mjs';
import PF from '../PF.js';

export default class PFDAO {
  #pf
  constructor(pf){
  if (pf instanceof PF) {
  this.#pf = pf;
  }
}
toJSON(){
  let cpf = [];
  for (let cpf of this.#pf.getCPF()){
    cpf.push(
      {                                  // 13 // Adiciona ao array um objeto com DDD e número
        CPF: cpf.getCpf(),
      });
    }

    return {                                        // 17 // Retorna objeto literal que representa todos os dados relevantes da PF
      nome: this.#pf.getNome(),
      email: this.#pf.getEmail(),
      cpf: this.#pf.getCPF(),
      titulo: this.#pf.getTitulo(),
      endereco: {
        logradouro: this.#pf.getEndereco().getLogradouro(),
        cep: this.#pf.getEndereco().getCep(),
      },
      telefone: fones,
    };
  }

  saveJSON() {                                      // 30 // Método para salvar o objeto PJ em formato JSON no localStorage
    // transforma em string JSON usando stringify() e armazena
    localStorage.setItem("pf", JSON.stringify(this.toJSON())); // 32
  }

  recoveryJSON() {                                  // 34 // Método para recuperar os dados de PJ armazenados
 // recupera a string armazenada e transforma em JSON usando parse()
 return JSON.parse(localStorage.getItem("pf"));  // 36
}

}                                                   // 38 // Fim da classe