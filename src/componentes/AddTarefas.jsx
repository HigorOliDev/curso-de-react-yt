import React, { useState } from "react";    

function Addtarefas({ adicionarTarefa }) {
   
    const [titulo, setTitulo] = useState('');
    const [descricao, setDescricao] = useState('');
    
    return(

        <div className="space-y-4 p-6  bg-slate-200 rounded-md shadow flex flex-col"> 

            <input type="text" 
            placeholder="Digite o titulo de uma nova tarefa" 
            className=" border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
            value={titulo}
            onChange={(event) => setTitulo(event.target.value)}
            />
            
            
            <input type="text" 
            placeholder="Digite tarefa" 
            className=" border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
            value={descricao}
            onChange={(event) => setDescricao(event.target.value)}
            />
            
            
            <button onClick={() => {
                if(!titulo.trim() || !descricao.trim()) {
                    return alert("Preencha os campos para adicionar uma tarefa");
                }
                adicionarTarefa(titulo, descricao)
                setDescricao('');
                setTitulo('');
            }}
            className=" bg-slate-500 text-white px4 py-2 rounded-md  font-medium cursor-pointer">
                Adicionar Tarefa
            </button>

        </div>
    );
}

export default Addtarefas;