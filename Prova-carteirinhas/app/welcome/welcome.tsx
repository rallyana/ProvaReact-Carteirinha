import { data } from "react-router";
import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
   const carteirinhas = [
    
    {"id": 1,
    nome_do_aluno:"Gabriel monteiro",
    curso:" Analise e Desenvolvimento de Sistemas",
    idade:"21 anos",
    numero_de_carteirinha: "1",
    data_de_emissão:"12/08/2026",
    },
   
   {"id": 2,
    nome_do_aluno:"Amanda Rodrigues",
    curso: "Desing Gráfico",
    idade: "19 anos",
    numero_de_carteirinha: "2",
    data_de_emissão:"13/08/2026"
   },

   {"id": 3,
    nome_do_aluno:"Carlos Eduardo",
    curso:" Engenharia de Software",
    idade:"23 anos",
    numero_de_carteirinha: "3",
    data_de_emissão:"14/08/2026",
    },
    
   {"id": 4,
    nome_do_aluno:"Beatriz Almeida",
    curso:" Administração",
    idade:"23 anos",
    numero_de_carteirinha: "4",
    data_de_emissão:"15/08/2026",
   },
   {"id": 5,
    nome_do_aluno:"Rafael Souza",
    curso:" Sistemas de informaçaõ",
    idade:"22 anos",
    numero_de_carteirinha: "5",
    data_de_emissão:"16/08/2026",
   },
  
 ]
   return(
    <main className="flex items-center justify-center p-100 bg bg-gray-200">
      <h1 className="font-bold text-center text-black">Carteirinha da biblioteca</h1>
      <span className="text-center text-black " >Alunos autorizados para emprestimo de livros</span>
      
      {carteirinhas.map((carteirinha) => (
         <div className="text-red-700">
          <h1 className="text-black">{carteirinha.nome_do_aluno}</h1>
          <h4 className="text-black">{carteirinha.curso}</h4>
          <h4 className="text-black">{carteirinha.idade}</h4>
          <h4 className="text-black">{carteirinha.numero_de_carteirinha}</h4>
          <h4 className="text-black">{carteirinha.data_de_emissão}</h4>
          </div>

        ) )
}
     


    </main>
    
    
  )
}
