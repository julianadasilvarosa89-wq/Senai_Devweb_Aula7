import { useState } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'

function NovoAluno() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')

  async function salvar() {
    const { error } = await supabase.from('alunos').insert([{ nome, email }])
    if (error) alert('Erro: ' + error.message)
    else alert('Aluno cadastrado!')
  }

  return (
    <PaginaLayout>
      <h1>Novo Aluno</h1>
      <p>Nome:</p>
      <input value={nome} onChange={e => setNome(e.target.value)} />
      <p>Email:</p>
      <input value={email} onChange={e => setEmail(e.target.value)} />
      <br /><br />
      <button onClick={salvar}>Salvar</button>
    </PaginaLayout>
  )
}
export default NovoAluno