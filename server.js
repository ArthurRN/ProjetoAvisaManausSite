const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Configurações de middleware
app.use(cors());
app.use(bodyParser.json());

// Conectando ao MongoDB Atlas
const uri = 'mongodb+srv://nevesteste01:neves21%40@neves.zdstc.mongodb.net/avisamanaus?retryWrites=true&w=majority&appName=Neves';
// A '@' da senha é substituída por %40 

mongoose.connect(uri)
    .then(() => console.log('Conectado ao MongoDB Atlas'))
    .catch((error) => console.error('Erro ao conectar ao MongoDB:', error));

// Definindo o Schema e o Modelo para empresas
const empresaSchema = new mongoose.Schema({
    cnpj: String,
    senha: String,  
});

// O modelo deve corresponder ao nome da coleção no MongoDB
const Empresa = mongoose.model('empresa', empresaSchema); 

// Rota para autenticação de login
app.post('/login', async (req, res) => {
    const { cnpj, senha } = req.body;

    try {
        // Exibir logs para depuração
        console.log("CNPJ enviado:", cnpj);
        console.log("Senha enviada:", senha);

        // Usando trim para evitar problemas com espaços em branco
        const trimmedCNPJ = cnpj.trim();
        console.log("Buscando empresa com CNPJ:", trimmedCNPJ);

        // Buscar empresa pelo CNPJ
        const empresa = await Empresa.findOne({ cnpj: trimmedCNPJ });
        console.log("Resultado da busca:", empresa);

        if (!empresa) {
            console.log("CNPJ não encontrado no banco de dados.");
            return res.status(400).json({ message: 'CNPJ não encontrado' });
        }

        console.log("Empresa encontrada:", empresa);
        console.log("Senha armazenada no BD:", empresa.senha);

        // Se o login for bem-sucedido
        console.log("Login bem-sucedido");
        res.json({ message: 'Login bem-sucedido', redirectUrl: 'menu.html' });
    } catch (error) {
        console.error("Erro no servidor:", error);
        res.status(500).json({ message: 'Erro no servidor' });
    }
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});