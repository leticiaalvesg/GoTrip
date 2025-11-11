import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Login() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
    cep: "",
    endereco: "",
  });

  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (form.cep.length === 8) {
      fetch(`https://viacep.com.br/ws/${form.cep}/json/`)
        .then((res) => res.json())
        .then((data) => {
          if (data.erro) {
            setErro("CEP não encontrado");
            setForm({ ...form, endereco: "" });
          } else {
            setForm({ ...form, endereco: `${data.logradouro}, ${data.localidade} - ${data.uf}` });
            setErro("");
          }
        })
        .catch(() => setErro("Erro ao buscar o CEP"));
    }
  }, [form.cep]);

  const validarFormulario = () => {
    if (!form.nome || !form.email || !form.senha || !form.confirmarSenha) {
      setErro("Todos os campos são obrigatórios");
      return false;
    }
    if (!form.email.includes("@")) {
      setErro("E-mail inválido");
      return false;
    }
    if (form.senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres");
      return false;
    }
    if (form.senha !== form.confirmarSenha) {
      setErro("As senhas não coincidem");
      return false;
    }
    setErro("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validarFormulario()) {
      setMensagem("Login realizado com sucesso!");
      localStorage.setItem("usuarioGoTrip", JSON.stringify(form));
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-r from-blue-100 to-indigo-200">
      <Header />
      <main className="flex justify-center items-center flex-grow mt-20 mb-10">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
          <h2 className="text-2xl font-bold text-indigo-600 text-center mb-4">Entrar no GoTrip</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input name="nome" value={form.nome} onChange={handleChange} placeholder="Nome" className="w-full p-2 border rounded" />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="E-mail" className="w-full p-2 border rounded" />
            <input name="senha" type="password" value={form.senha} onChange={handleChange} placeholder="Senha" className="w-full p-2 border rounded" />
            <input name="confirmarSenha" type="password" value={form.confirmarSenha} onChange={handleChange} placeholder="Confirmar Senha" className="w-full p-2 border rounded" />
            <input name="cep" value={form.cep} onChange={handleChange} placeholder="CEP" className="w-full p-2 border rounded" />
            <input name="endereco" value={form.endereco} disabled className="w-full p-2 border rounded bg-gray-100" />
            <div className="flex justify-between">
              <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Entrar</button>
              <button type="button" onClick={() => setForm({ nome: "", email: "", senha: "", confirmarSenha: "", cep: "", endereco: "" })} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancelar</button>
            </div>
            <p className="text-sm text-center mt-2">
              Não tem conta? <Link to="/register" className="text-indigo-600 underline">Cadastre-se</Link>
            </p>
          </form>
          {erro && <p className="text-red-500 mt-2">{erro}</p>}
          {mensagem && <p className="text-green-600 mt-2">{mensagem}</p>}
        </div>
      </main>
      <Footer />
    </div>
  );
}
