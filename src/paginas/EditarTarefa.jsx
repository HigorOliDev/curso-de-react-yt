import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

function EditarTarefa() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tarefaEncontrada, setTarefaEncontrada] = useState(true);

  useEffect(() => {
    const id = Number(searchParams.get('id'));
    const tarefas = JSON.parse(localStorage.getItem('tasks') || '[]');
    const tarefa = tarefas.find((item) => item.id === id);

    if (!tarefa) {
      setTarefaEncontrada(false);
      return;
    }

    setTitulo(tarefa.titulo);
    setDescricao(tarefa.descricao);
  }, [searchParams]);

  function salvarEdicao() {
    if (!titulo.trim() || !descricao.trim()) {
      return alert('Preencha os campos antes de salvar.');
    }

    const id = Number(searchParams.get('id'));
    const tarefas = JSON.parse(localStorage.getItem('tasks') || '[]');
    const tarefasAtualizadas = tarefas.map((item) => {
      if (item.id === id) {
        return { ...item, titulo, descricao };
      }
      return item;
    });

    localStorage.setItem('tasks', JSON.stringify(tarefasAtualizadas));
    navigate('/');
  }

  if (!tarefaEncontrada) {
    return (
      <div className="w-screen h-screen bg-slate-500 p-6 flex items-center justify-center">
        <div className="w-500px bg-slate-200 p-6 rounded-md shadow text-center">
          <p className="text-slate-600 mb-4">Tarefa não encontrada.</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-slate-500 text-white px-4 py-2 rounded-md"
          >
            Voltar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen bg-slate-500 p-6">
      <div className="w-500px mx-auto space-y-4">
        <div className="flex justify-center relative mb-6">
          <button
            onClick={() => navigate(-1)}
            className="cursor-pointer absolute left-0 top-0 bottom-0 text-slate-50"
          >
            <ChevronLeft />
          </button>

          <h1 className="text-3xl text-slate-50 font-bold text-center">
            Editar Tarefa
          </h1>
        </div>

        <div className="bg-slate-200 p-6 rounded-md shadow space-y-4">
          <label className="block text-slate-600 font-semibold">Título</label>
          <input
            type="text"
            value={titulo}
            onChange={(event) => setTitulo(event.target.value)}
            className="w-full border border-slate-300 px-4 py-2 rounded-md outline-none"
          />

          <label className="block text-slate-600 font-semibold">
            Descrição
          </label>
          <textarea
            value={descricao}
            onChange={(event) => setDescricao(event.target.value)}
            className="w-full border border-slate-300 px-4 py-2 rounded-md outline-none resize-none"
            rows={4}
          />

          <button
            onClick={salvarEdicao}
            className="w-full bg-slate-500 text-white px-4 py-3 rounded-md font-medium"
          >
            Salvar alterações
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditarTarefa;
