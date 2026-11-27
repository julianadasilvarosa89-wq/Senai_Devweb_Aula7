import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'

function EditarAluno() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")

  // Carrega os dados do aluno quando abre a página
  useEffect(() => {
    async function carregarAluno() {
      const { data } = await supabase
        .from('alunos')
        .select('*')
        .eq('id', id)
        .single()

      if (data) {
        setNome(data.nome)
        setEmail(data.email)
      }
    }
    carregarAluno()
  }, [id])

  async function atualizarAluno(e) {
    e.preventDefault()

    if (nome === "" || email === "") {
      alert('Preencha todos os campos!')
      return
    }

    const { error } = await supabase
      .from('alunos')
      .update({
        nome: nome,
        email: email
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar aluno: ' + error.message)
    } else {
      alert('Aluno atualizado com sucesso!')
      navegar('/alunos')
    }
  }

  return (
    <div>
      <h1>Editar Aluno</h1>
      <form onSubmit={atualizarAluno}>
        <label>Nome:</label><br />
        <input value={nome} onChange={(e) => setNome(e.target.value)} /><br /><br />

        <label>Email:</label><br />
        <input value={email} onChange={(e) => setEmail(e.target.value)} /><br /><br />

        <button type="submit">Atualizar</button>
      </form>
    </div>
  )
}

export default EditarAluno