import Contato from "../model/Contato.js";
import { type Request, type Response } from 'express';

class ContatoController extends Contato {
    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const listaDeContatos: Array<Contato> = await Contato.listarContatos() ?? [];
            return res.status(200).json(listaDeContatos);
        } catch (error) {
            console.error(`Erro no modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível obter a lista de contatos." });
        }
    }
    static async contato(req: Request, res: Response): Promise<Response> {
        try {
            const idContato: number = parseInt(req.params.idContato as string);
            const respostaModel = await Contato.listarContato(idContato);
            return res.status(200).json(respostaModel);
        } catch (error) {
            console.error(`Erro no modelo ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível obter informação de Contato" });
        }
    }

    static async remover(req: Request, res: Response): Promise<Response> {
        try {
            const idContato: number = parseInt(req.params.idContato as string);

            if (isNaN(idContato) || idContato <= 0) {
                return res.status(400).json({ mensagem: "ID inválido." });
            }

            const respostaModel: boolean = await Contato.removerContato(idContato);

            if (respostaModel) {
                return res.status(200).json({ mensagem: "Contato removido com sucesso." });
            } else {
                return res.status(400).json({ mensagem: "Não foi possível remover o contato" })
            }
        } catch (error) {
            console.error(`Erro ao acessar modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível remover o contato" });

        }
    }
}

export default ContatoController;