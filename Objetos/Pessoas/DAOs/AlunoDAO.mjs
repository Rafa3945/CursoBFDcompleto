import {localStorage} from './localStorage.mjs';
import Aluno from '../Aluno.js';
export default class AlunoDAO{

  #aluno;

  constructor(aluno){
    if(aluno instanceof Aluno){
      this.#aluno = aluno;
    }
  }

  toJSON(){
    let fones = [];
    for(let fone of this.#aluno.getTelefones())
      {
          fones.push({
               ddd : fone.getDdd(),
               numero : fone.getNumero(),
          });
      }
    return {
      nome : this.#aluno.getNome(),
      email : this.#aluno.getEmail(),
      cpf : this.#aluno.getCNPJ(),
      matricula: this.#aluno.getMatricula(),
      curso: this.#aluno.getCurso(),
      endereco : {
         logradouro : this.#aluno.getEndereco().getLogradouro(),
         cep : this.#aluno.getEndereco().getCep(), 
      },
      telefone : fones,
    };
  }

  saveJSON(){
   // transforma em string JSON usando stringify() e armazena
   localStorage.setItem("Aluno", JSON.stringify(this.toJSON()));
  }
  recoveryJSON(){
   // recupera a string armazenada e transforma em JSON usando parse()
   return JSON.parse(localStorage.getItem("Aluno"));
  }

}
