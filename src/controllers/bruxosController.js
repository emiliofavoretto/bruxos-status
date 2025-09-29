import routes from "../routes/bruxosRoutes.js";
import dados from "./../modules/dados.js";
const { bruxos } = dados;

const getAllBruxos = (req, res) => {
   let resultados = bruxos

    res.status(200).json({
        total: resultados.length,
        bruxos: resultados,
        message: "Lista de bruxos convocada com sucesso"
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

    res.status(404).json({
        success: false,
        message: "Nenhum bruxo foi encontrado no Beco Diagonal!"
    });
}


const createBruxo = (req, res) => {
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo} = req.body;

    const bruxoExistente = bruxos.some((b) => b.nome.toLowerCase() === nome.toLowerCase());
    if (bruxoExistente) {
        return res.status(409).json({
            status: 409,
            success: false,
            message: "Já existe um bruxo com esse nome!"
        });
    }

    if(!nome || !casa){
        return res.status(400).json({
            success: false,
            message: "Feitiço mal executado! Verifique os ingredientes."
       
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

const deleteBruxos = (req, res) => {
    const id = parseInt(req.params.id);

    if(isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "O ID selecionado é invalido"
        });
    }

    const bruxoParaRemover = bruxos.find(b => b.id === id);

    if(!bruxoParaRemover) {
        return res.status(404).json({
            success: false,
            message: `O Bruxo com o ID ${id} não existe`
        });
    }

    const bruxosFiltrados = bruxos.filter(b => b.id !== id);
    bruxos.splice(0, bruxos.length, ...bruxosFiltrados);


    res.status(200).json({
        success: true,
        message: "Bruxo expulso de Hogwarts com sucesso!"
    })
};

const updateBruxos = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "O id deve ser válido"
        });
    }

    const bruxoExiste = bruxos.find(b => b.id === id);

    if (!bruxoExiste) {
        return res.status(404).json({
            success: false,
            message: "Não é possível reparar o que não existe!"
        });
    }

    const bruxosAtualizados = bruxos.map((bruxos) =>
    bruxos.id === id
      ? {
          ...bruxos,
          ...(nome && {
            nome,
          }),
          ...(casa && {
            casa,
          }),
          ...(anoNascimento && {
            anoNascimento,
          }),
          ...(especialidade && {
            especialidade,
          }),
          ...(nivelMagia && {
            nivelMagia,
          }),
          ...(ativo && {
            ativo,
          }),
        }
      : bruxos
  );

    bruxos.splice(0, bruxos.length, ...bruxosAtualizados);

    const bruxoAtualizado = bruxos.find(b => b.id === id);

    res.status(200).json({
        success: true,
        message: "Bruxo atualizado com sucesso",
        data: bruxoAtualizado
    });

}

export {getAllBruxos, getBruxosbyId, createBruxo, deleteBruxos, updateBruxos}