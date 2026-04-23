import { ChevronRight, Trash2, Edit3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Tarefas(props) {
  const navigate = useNavigate();

  function onSeeDetailsClick(tarefa) {
    const query = new URLSearchParams();
    query.set('title', tarefa.titulo);
    query.set('description', tarefa.descricao);
    navigate(`/detalhes?${query.toString()}`);
  }

  function onEditClick(tarefa) {
    navigate(`/editar?id=${tarefa.id}`);
  }

  return (
    <ul className="space-y-4 p-6  bg-slate-200 rounded-md shadow">
      {props.tarefas.map((tarefas) => (
        <li key={tarefas.id} className="flex gap-2">
          <button
            onClick={() => props.aoClicar(tarefas.id)}
            className={
              'bg-slate-400 text-left w-full p-2 rounded-md cursor-pointer font-semibold' +
              (tarefas.completa
                ? ' line-through text-green-300'
                : ' text-white')
            }
          >
            {tarefas.titulo}
          </button>

          <button
            onClick={() => onSeeDetailsClick(tarefas)}
            className="bg-slate-400 text-white p-2 rounded-md cursor-pointer"
          >
            <ChevronRight />
          </button>

          <button
            onClick={() => onEditClick(tarefas)}
            className="bg-slate-400 text-white p-2 rounded-md cursor-pointer"
          >
            <Edit3 />
          </button>

          <button
            onClick={() => {
              props.deletar(tarefas.id);
              alert('Você deletou uma Tarefa');
            }}
            className="bg-slate-400 text-white p-2 rounded-md cursor-pointer"
          >
            <Trash2 />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tarefas;
