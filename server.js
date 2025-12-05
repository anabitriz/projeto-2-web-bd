
const express = require('express');
const exphbs = require('express-handlebars');

const app = express();
const port = 3000;

const Servico = require('./models/servico.model');
const Cliente = require('./models/cliente.model');
const Agendamento = require('./models/agendamento.model');


const bd = require('./config/database');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine('handlebars', exphbs.engine({ defaultLayout: false }));
app.set('view engine', 'handlebars');


app.get("/", (req, res) => {
  res.render("inicio");
});


// SERVIÇOS
app.get("/servicos", async (req, res) => {
  try {
    let servicos = await Servico.findAll({ raw: true });
    res.render('servicos/listar', { servicos });
  } 
  catch (error) {
    console.error('Erro ao listar serviços', error);
    res.status(500).send('Erro ao listar serviços.');
  }
});

// criar
app.post("/servicos/criar", async (req, res) => {
  try {
    await Servico.create({ nome: req.body.nome });
    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao criar serviço:", error);
    res.status(500).send("Erro ao criar serviço.");
  }
});

// detalhar
app.get("/servicos/:id", async (req, res) => {
  try {
    const servicoDetalhar = await Servico.findByPk(req.params.id, { raw: true });
    res.render("servicos/detalhes", { servico: servicoDetalhar });
  } catch (error) {
    console.error("Erro ao detalhar serviço:", error);
    res.status(500).send("Erro ao detalhar serviço.");
  }
});

// editar
app.get("/servicos/editar/:id", async (req, res) => {
  try {
    const servicoEditar = await Servico.findByPk(req.params.id, { raw: true });
    res.render("servicos/editar", { servico: servicoEditar });
  } catch (error) {
    console.error("Erro ao buscar serviço para edição:", error);
    res.status(500).send("Erro ao buscar serviço para edição.");
  }
});

// atualizar
app.post("/servicos/:id", async (req, res) => {
  try {
    let servicoAtualizar = await Servico.findByPk(req.params.id);
    servicoAtualizar.nome = req.body.nome;
    await servicoAtualizar.save();

    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao atualizar serviço:", error);
    res.status(500).send("Erro ao atualizar serviço.");
  }
});

// remover
app.get("/servicos/remover/:id", async (req, res) => {
  try {
    const servicoExcluir = await Servico.findByPk(req.params.id);
    await servicoExcluir.destroy();

    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao excluir serviço:", error);
    res.status(500).send("Erro interno ao excluir serviço!");
  }
});



// CLIENTES
app.get("/clientes", async (req, res) => {
  try {
    const clientes = await Cliente.findAll({ raw: true });
    res.render("clientes/listar", { clientes });
  } catch (error) {
    console.error("Erro ao listar clientes:", error);
    res.status(500).send("Erro ao listar clientes.");
  }
});


app.post("/clientes/criar", async (req, res) => {
  try {
    await Cliente.create({
      nome: req.body.nome,
      telefone: req.body.telefone
    });
    res.redirect("/clientes");
  } catch (error) {
    console.error("Erro ao criar cliente:", error);
    res.status(500).send("Erro ao criar cliente.");
  }
});

app.get("/clientes/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id, { raw: true });

    if (!cliente) return res.status(404).send("Cliente não encontrado.");

    res.render("clientes/detalhes", { cliente });
  } catch (error) {
    console.error("Erro ao detalhar cliente:", error);
    res.status(500).send("Erro ao detalhar cliente.");
  }
});


app.get("/clientes/editar/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id, { raw: true });

    res.render("clientes/editar", { cliente });
  } catch (error) {
    console.error("Erro ao buscar cliente para edição:", error);
    res.status(500).send("Erro ao editar cliente.");
  }
});


app.post("/clientes/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);

    cliente.nome = req.body.nome;
    cliente.telefone = req.body.telefone;

    await cliente.save();
    res.redirect("/clientes");

  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);
    res.status(500).send("Erro ao atualizar cliente.");
  }
});


app.get("/clientes/remover/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    await cliente.destroy();
    res.redirect("/clientes");
  } catch (error) {
    console.error("Erro ao excluir cliente:", error);
    res.status(500).send("Erro ao excluir cliente.");
  }
});


// AGENDAMENTOS
app.get("/agendamentos", async (req, res) => {
  try {
    const agendamentos = await Agendamento.findAll({ raw: true });

    res.render("agendamentos/listar", { agendamentos });
  } catch (error) {
    console.error("Erro ao listar agendamentos:", error);
    res.status(500).send("Erro ao listar agendamentos.");
  }
});


app.post("/agendamentos/criar", async (req, res) => {
  try {
    await Agendamento.create({
      horario: req.body.horario,
      clienteNome: req.body.clienteNome,
      servicoNome: req.body.servicoNome
    });

    res.redirect("/agendamentos/listar");
  } catch (error) {
    console.error("Erro ao criar agendamento:", error);
    res.status(500).send("Erro ao criar agendamento.");
  }
});



app.get("/agendamentos/:id", async (req, res) => {
  try {
    const a = await Agendamento.findByPk(req.params.id, { raw: true });

    res.render("agendamentos/detalhes", { agendamento: a });
  } catch (error) {
    console.error("Erro ao detalhar agendamento:", error);
    res.status(500).send("Erro ao detalhar agendamento.");
  }
});


app.get("/agendamentos/editar/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id, { raw: true });

    const clientes = await Cliente.findAll({ raw: true });
    const servicos = await Servico.findAll({ raw: true });

    res.render("agendamentos/editar", { agendamento, clientes, servicos });

  } catch (error) {
    console.error("Erro ao buscar agendamento para edição:", error);
    res.status(500).send("Erro ao editar agendamento.");
  }
});


app.post("/agendamentos/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);

    agendamento.horario = req.body.horario;
    agendamento.clienteId = req.body.clienteId;
    agendamento.servicoId = req.body.servicoId;

    await agendamento.save();
    res.redirect("/agendamentos");

  } catch (error) {
    console.error("Erro ao atualizar agendamento:", error);
    res.status(500).send("Erro ao atualizar agendamento.");
  }
});

app.get("/agendamentos/remover/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);
    await agendamento.destroy();

    res.redirect("/agendamentos");

  } catch (error) {
    console.error("Erro ao remover agendamento:", error);
    res.status(500).send("Erro ao remover agendamento.");
  }
});




bd.sync({ force: false }) // force: true recria as tabelas (cuidado em produção!)
  .then(() => {
    console.log("Banco sincronizado com sucesso!");
    app.listen(port, () => console.log(`Servidor rodando na porta http://localhost:${port}`));
  })
  .catch(err => console.error("Erro ao sincronizar banco:", err));