import { DatabaseModel } from "./DatabaseModel.js";
// import { ContatoDTO } from "../interface/ContatoDTO.js";

const database = new DatabaseModel().pool;

class Contato {
    private idContato: number = 0;
    private nome: string;
    private telefone: string;
    private email: string;
    private endereco: string;
    private aniversario: Date;
    private situacao: boolean = true;

    constructor(
        _nome: string,
        _telefone?: string,
        _email?: string,
        _endereco?: string,
        _aniversario?: Date,
        _situacao?: boolean
    ) {
        this.nome = _nome;
        this.telefone = _telefone || '';
        this.email = _email || '';
        this.endereco = _endereco || '';
        this.aniversario = _aniversario || new Date('1900-01-01');
        this.situacao = _situacao || false;
    }

    public getIdContato() {
        return this.idContato;
    }
    public setIdContato(idContato: number) {
        this.idContato = idContato;
    }

    public getNome() {
        return this.nome;
    }
    public setNome(nome: string) {
        this.nome = nome;
    }

    public getTelefone() {
        return this.telefone;
    }
    public setTelefone(telefone: string) {
        this.telefone = telefone;
    }

    public getEmail() {
        return this.email;
    }
    public setEmail(email: string) {
        this.email = email;
    }

    public getEndereco() {
        return this.endereco;
    }
    public setEndereco(endereco: string) {
        this.endereco = endereco;
    }

    public getAniversario() {
        return this.aniversario;
    }
    public setAniversario(aniversario: Date) {
        this.aniversario = aniversario;
    }

    public getSituacao() {
        return this.situacao;
    }
    public setSituacao(situacao: boolean) {
        this.situacao = situacao;
    }

    // Função para retornar a lista de contatos
    static async listarContatos(): Promise<Array<Contato> | null> {
        try {
            let listaDeContatos: Array<Contato> = [];

            const querySelectContatos = `SELECT * FROM contatos WHERE situacao=TRUE;`;

            const respostaBD = await database.query(querySelectContatos);

            respostaBD.rows.forEach((contatoBD) => {
                const novoContato: Contato = new Contato(
                    contatoBD.nome,
                    contatoBD.telefone,
                    contatoBD.email,
                    contatoBD.endereco,
                    contatoBD.aniversario,
                    contatoBD.situacao
                )

                novoContato.setIdContato(contatoBD.id_contato);
                novoContato.setSituacao(contatoBD.situacao);

                listaDeContatos.push(novoContato);
            });

            return listaDeContatos;
        } catch (error) {
            console.error(`Erro na consulta com o banco de dados. ${error}`);
            return null;
        }
    }

    static async listarContato(idContato: number): Promise<Contato | null> {
        try {
            const querySelectContato = `SELECT * FROM contatos WHERE id_contato=$1 AND situacao=TRUE;`;

            const respostaBD = await database.query(querySelectContato, [idContato]);

            const novoContato: Contato = new Contato(
                respostaBD.rows[0].nome,
                respostaBD.rows[0].telefone,
                respostaBD.rows[0].email,
                respostaBD.rows[0].endereco,
                respostaBD.rows[0].aniversario
            );

            novoContato.setIdContato(respostaBD.rows[0].id_contato);
            novoContato.setSituacao(respostaBD.rows[0].situacao);

            return novoContato;
        } catch (error) {
            console.error(`Erro ao buscar cliente no banco de dados. ${error}`);
            return null;
        }
    }

    static async removerContato(id_contato: number): Promise<boolean> {
        try {
            const queryDeleteContato = `DELETE FROM contatos WHERE id_contato = $1`;

            const respostaBD = await database.query(queryDeleteContato, [id_contato]);

            if (respostaBD.rowCount != 0) {
                console.info(`Contato removido com sucesso`);
                return true;
            }

            return false;
        } catch (error) {
            console.error(`Erro ao remover contado do banco de dados, ${error}`)
            return false;
        }
    }
}

export default Contato;