import express from "express";
import ContatoController from "./controller/ContatoController.js";

const router = express.Router();

router.get('/', (req, res) => {
    res.status(200).json({ mensagem: "Aplicação online.",
        timestamp: `${new Date().toLocaleString('pt-br')}` });
})

// Rotas de contatos
router.get('/api/contato', ContatoController.todos);
router.get('/api/contato/:idContato', ContatoController.contato);
router.delete('/api/contato/remover/:idContato', ContatoController.remover)

export { router };