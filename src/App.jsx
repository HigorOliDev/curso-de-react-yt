
import './App.css';
import {useEffect, useState } from 'react';
import Tarefas from './componentes/Tarefas';
import Addtarefas from './componentes/AddTarefas';

function App() {
  const [tarefas, setTarefas] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tarefas));
},  [tarefas]);

  /*useEffect(() => {
  alert('Você abriu o Gerenciador de Tarefas!');
})*/

function aoClicar(Idtarefa) {
  const novaTarefa = tarefas.map(tarefas => {
    if(tarefas.id === Idtarefa) {
      return {...tarefas, completa: !tarefas.completa};
    }
    return tarefas;
  });
  setTarefas(novaTarefa); 
}


function deletar(Idtarefa) {
  const novasTarefas = tarefas.filter(tarefas => tarefas.id !== Idtarefa);
  setTarefas(novasTarefas);
}
  

function adicionarTarefa(titulo, descricao) {
  const novaTarefa = {
    id: tarefas.length + 1,
    titulo: titulo,
    descricao: descricao,
    completa: false
  }
  setTarefas([...tarefas, novaTarefa]);
}


  return(
    <div className='w-screen h-screen bg-slate-500 flex justify-center p-6'>
    <div className='w-500px space-y-4'>
      <h1 className='text-3xl text-slate-50 font-bold text-center'>Gerenciadores de Tarefas</h1>
    <Addtarefas adicionarTarefa={adicionarTarefa}/>
    <Tarefas tarefas={tarefas} aoClicar={aoClicar} deletar={deletar}/>
    </div>
    </div>
  );
}

export default App;