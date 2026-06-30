"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [modo, setModo] = useState<"login" | "cadastro">("login");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  async function handleAuth() {
    setLoading(true);
    setErro("");

    try {
      let authData;

      // =========================
      // LOGIN OU CADASTRO
      // =========================
      if (modo === "login") {
        authData = await supabase.auth.signInWithPassword({
          email,
          password,
        });
      } else {
        authData = await supabase.auth.signUp({
          email,
          password,
        });
      }

      if (authData.error) {
        setErro(authData.error.message);
        setLoading(false);
        return;
      }

      const user = authData.data.user;

      if (!user) {
        setErro("Usuário não encontrado");
        setLoading(false);
        return;
      }

      // =========================
      // BUSCAR PROFILE NO BANCO
      // =========================
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (profileError) {
        setErro("Erro ao buscar perfil");
        setLoading(false);
        return;
      }

      // =========================
      // REDIRECIONAMENTO POR TIPO
      // =========================
      const tipo = profile?.tipo_usuario;

      if (tipo === "administrador") {
        window.location.href = "/admin";
        return;
      }

      if (tipo === "empresa") {
        window.location.href = "/dashboard";
        return;
      }

      if (tipo === "restaurante") {
        window.location.href = "/dashboard";
        return;
      }

      if (tipo === "pessoa") {
        window.location.href = "/home";
        return;
      }

      // fallback
      window.location.href = "/dashboard";
    } catch (err: any) {
      setErro("Erro inesperado");
    }

    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 400, margin: "80px auto", padding: 20 }}>
      <h1>{modo === "login" ? "Login" : "Criar Conta"}</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <input
        placeholder="Senha"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      {erro && (
        <p style={{ color: "red", fontSize: 14 }}>{erro}</p>
      )}

      <button
        onClick={handleAuth}
        disabled={loading}
        style={{
          width: "100%",
          padding: 10,
          background: "black",
          color: "white",
        }}
      >
        {loading
          ? "Carregando..."
          : modo === "login"
          ? "Entrar"
          : "Criar conta"}
      </button>

      <p
        style={{ marginTop: 10, cursor: "pointer" }}
        onClick={() =>
          setModo(modo === "login" ? "cadastro" : "login")
        }
      >
        {modo === "login"
          ? "Não tem conta? Criar"
          : "Já tem conta? Login"}
      </p>
    </div>
  );
}