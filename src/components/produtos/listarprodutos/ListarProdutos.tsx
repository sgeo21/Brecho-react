import { useEffect, useState } from "react";
import CardProdutos from "../cardprodutos/CardProdutos"
import type Produto from "../../../models/Produto";
import { SyncLoader } from "react-spinners";
import { listar } from "../../../services/service";
 
function ListarProdutos() {
 
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
 
    async function buscarProdutos() {
 
        setIsLoading(true);
 
        try {
            await listar('/produtos', setProdutos)
        } catch {
            alert('Erro ao listar todos os produtos!')
        } finally {
            setIsLoading(false);
        }
    }
 
    useEffect(() => {
        buscarProdutos();
    }, [produtos.length])
 
    return (
        <>
            {
                isLoading && (
                    <div className="flex justify-center w-full my-8">
                        <SyncLoader
                            color="#312e81"
                            size={32}
                        />
                    </div>
                )
            }
            {
                (!isLoading && produtos.length === 0) && (
                    <span className="text-3xl text-center my-8">
                        Nenhum produto foi encontrado!
                    </span>
                )
            }
 
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-4">
                {
                    produtos.map((produto) => (
                        <CardProdutos key={produto.id} produto={produto}/>
                    ))
                }
                    </div>
    	</>
    )
}
export default ListarProdutos
