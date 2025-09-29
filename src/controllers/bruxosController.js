import routes from "../routes/bruxosRoutes.js";
import dados from "./../modules/dados.js";
const { bruxos } = dados;

const getAllBruxos = (req, res) => {
   let resultados = bruxos

    res.status(200).json({
        total: resultados.length,
        bruxos: resultados
    });
}

const getBruxosbyId = (req,res) => {
    let id = req.params.id;
    id = parseInt(id);

    const bruxo = bruxos.find(b => b.id === id);

    res.status(200).json({
        total: bruxos.length,
        bruxo: bruxo
    });
}


const createBruxo = (req, res) => {
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo} = req.body;

    if(!nome || casa){
        return res.status(400).json({
            success: false,
            message: "nome e casa são obrigatorios"
       
        });
    }
    const novoBruxo = {
    id: bruxos.length + 1,
    nome: nome,
    casa: casa,
    anoNascimento: parseInt(anoNascimento),
    especialidade: especialidade,
    nivelMagia: nivelMagia,
    ativo: ativo
}

bruxos.push(novoBruxo);
res.status(201).json ({
    success: true,
    message:"Bruxo cadastrado com sucesso",
    bruxo: novoBruxo
});
}

const deleteBruxos = (req,res) => {
    const id = parseInt(req.params.id);

    if(isNaN){
        return res.status(400).json({
            success: false,
            message: "O ID deve ser valido"
        })
    }

    const bruxoParaRemover = bruxos.find(b => b.id === id);
    
    if(!bruxoParaRemover) {
        return res.status(404).json({
            success: false,
            message:`Bruxos com id: ${id} não existe`
        })
    } 

    const BruxosFiltrados = bruxos.filter(bruxos => bruxos.id !== id);

    bruxos.slice(0, bruxos.length, ...BruxosFiltrados);

    res.status(200).json({
        succcess: true,
        message: `O bruxo ${id} foi removido com sucesso`
    });
}

const updateBruxos = (req, res) => {
    const id = parseInt(req.params.id);
    const {nome, casa, anoNascimento, especialidade, nivelMagia, ativo } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "O id deve ser válido"
        });
    }

    const bruxoExiste = bruxos.find(c => c.id === id);

    if (!bruxoExiste) {
        return res.status(404).json({
            success: false,
            message: "bruxo não existe"
        });
    }

    const bruxosAtualizados = bruxos.map(bruxo => 
        bruxo.id === id
    ? {
        ...bruxo,
        ...bruxo(nome && { nome }),
        ...bruxo(casa && { casa }),
        ...bruxo(anoNascimento && { anoNascimento }),
        ...bruxo(especialidade && { especialidade }),
        ...bruxo(nivelMagia && { nivelMagia }),
        ...bruxo(ativo && { ativo })

    }
       :bruxo 
    );

    animes.splice(0, bruxos.length, ...bruxosAtualizados);

    const bruxoAtualizado = bruxos.find(c => c.id === id);

    res.status(200).json({
        success: true,
        message: "Bruxo atualizado com sucesso",
        data: bruxoAtualizado
    });
}

export {getAllBruxos, getBruxosbyId, createBruxo, deleteBruxos, updateBruxos}