import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import type Produto from "../../../models/Produto";
import { listar } from "../../../services/service";

 
function FormProduto() {
 
  const navigate = useNavigate();
 
  const[isLoading, setIsLoading] = useState<boolean>(false);
 
  const [categorias, setCategorias] = useState<Categoria[]>([]);
 
  const [categorias, setCategoria] = useState<Categoria>({
    id: 0,
    departamento: "",
});
 
  const[produto, setProduto] = useState<Produto<({} as Produto);
 
  const {id } = useParams<{ id: string }>()
 
//Criar as funções para preencher os estados criados acima
 
  async function buscarProdutoPorId(id: string){
 
      try{
        await listar(`/produtos/${id}`, setProduto) // As crases servem para fazer uma interpolação de String, ou seja: a gente junta texto e varivável e coloca entre crases
      }catch{
        alert('Erro ao listar todos os produtos!')
      }
  }
 
    async function buscarCategoriaPorId(id: string){
 
      try{
        await listar(`/categorias/${id}`, setCategoria)
      }catch{
        alert('Erro ao listar categorias!')
      }
  }
 
    async function buscarCategorias(){
      try{
        await listar(`/categorias/`, setCategorias)
      }catch{
        alert('Erro ao listar todas as categorias!')
      }
  }
 
  useEffect(() => {
    buscarCategorias() //busca as categorias
  }, [id]) //aqui indica que ele traga as categorias ainda que o Id seja alterado
 
 
 
 
  return (
    <div
      className="container flex flex-col items-center justify-start mx-auto bg-slate-100 min-h-[70vh]
        px-4 py-12"
    >
      <h1 className="mb-8 text-3xl font-semibold text-center md:text-4xl text-slate-800">
        Cadastrar Produto
      </h1>
 
      <form
        className="flex flex-col w-full max-w-xl gap-4 p-4 bg-white border shadow-sm rounded-xl border-slate-200"
      >
        {/* Nome */}
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-medium text-slate-800">
            Nome do Produto
          </label>
          <input
            type="text"
            placeholder="Nome do produto"
            name="nome"
            id="nome"
            required
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
 
    <div className="flex gap-4">
 
    {/* Tamanho */}
        <div className="flex flex-col gap-2 w-1/2">
          <label htmlFor="tamanho" className="font-medium text-slate-800">
            Tamanho do Produto
          </label>
          <input
            type="text"
            placeholder="Tamanho do produto (P M | 36 40)"
            name="tamanho"
            id="tamanho"
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
 
        {/* Preço */}
        <div className="flex flex-col gap-2 w-1/2">
          <label htmlFor="preco" className="font-medium text-slate-800">
            Preço do Produto
          </label>
          <input
            type="number"
            step=".01"
            placeholder="Preço do produto"
            name="preco"
            id="preco"
            required
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
 
    </div>
 
        {/* Foto */}
        <div className="flex flex-col gap-2">
          <label htmlFor="foto" className="font-medium text-slate-800">
            Foto do Produto
          </label>
          <input
            type="text"
            placeholder="Link da foto do produto"
            name="foto"
            id="foto"
            required
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
 
        {/* Categoria */}
        <div className="flex flex-col gap-2">
          <label htmlFor="categoria" className="font-medium text-slate-800">
            Categoria do Produto
          </label>
 
          <select
            name="categoria"
            id="categoria"
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
          >
            <option value="" disabled>
              Selecione uma Categoria
            </option>
            {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
								{categoria.tipo}
            </option>
						))}
 
          </select>
        </div>
 
        {/* Botão */}
        <button
          className="flex items-center justify-center w-full py-2 mt-2 text-base font-semibold text-white transition rounded-lg bg-rose-400 hover:bg-rose-500"
          type="submit"
        >
            Cadastrar
        </button>
      </form>
    </div>
  )
}
 
export default FormProduto
