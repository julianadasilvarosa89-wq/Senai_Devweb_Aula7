import { useState, useEffect } from 'react'
import { supabase } from './supabase.js'

function App() {
  const [pagina, setPagina] = useState('inicio')
  const [nome, setNome] = useState('')
  const [turma, setTurma] = useState('3º A')
  const [nota, setNota] = useState(0)
  const [busca, setBusca] = useState('')
  const [alunos, setAlunos] = useState([])
  const [idEditando, setIdEditando] = useState(null)

  async function carregarAlunos() {
    const { data } = await supabase.from('alunos').select('*').order('id', { ascending: true })
    if (data) setAlunos(data)
  }

  useEffect(() => {
    carregarAlunos()
  }, [])

  async function cadastrar() {
    if (!nome) return alert('Digite o nome!')
    const { error } = await supabase.from('alunos').insert([{ nome, turma, nota: 0 }])
    if (error) return alert('Erro: ' + error.message)
    setNome('')
    setPagina('alunos')
    carregarAlunos()
  }

  async function excluir(id) {
    if (confirm('Excluir esse aluno?')) {
      await supabase.from('alunos').delete().eq('id', id)
      carregarAlunos()
    }
  }

  function EditarAlunoPage(a) {
    setIdEditando(a.id)
    setNome(a.nome)
    setTurma(a.turma)
    setNota(a.nota || 0)
    setPagina('editar')
  }

  // PRÁTICA 7 - Função Voltar (igual do slide)
  function Voltar() {
    setPagina('alunos') // no slide seria: navegar('/Alunos')
  }

  async function atualizarAluno(e) {
    e.preventDefault()
    if (nome === "") {
      alert('Preencha todos os campos!')
      return
    }
    const { error } = await supabase.from('alunos').update({ nome: nome, turma: turma, nota: nota }).eq('id', idEditando)
    if (error) {
      alert('Erro ao atualizar aluno: ' + error.message)
    } else {
      alert('Aluno atualizado com sucesso!')
      setPagina('alunos')
      carregarAlunos()
    }
  }

  const alunosFiltrados = alunos.filter(a => a.nome.toLowerCase().includes(busca.toLowerCase()))

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ width: '220px', background: '#1e3a5f', color: 'white', padding: '20px' }}>
        <h2>Escola Nova</h2>
        <p onClick={() => setPagina('inicio')} style={{ cursor: 'pointer' }}>🏠 Início</p>
        <p onClick={() => setPagina('alunos')} style={{ cursor: 'pointer' }}>👨‍🎓 Alunos</p>
        <p onClick={() => setPagina('cadastrar')} style={{ cursor: 'pointer' }}>➕ Cadastrar</p>
        <p onClick={() => setPagina('turmas')} style={{ cursor: 'pointer' }}>🏫 Turmas</p>
      </div>

      <div style={{ flex: 1, padding: '30px', background: '#f0f2f5' }}>
        {pagina === 'inicio' && (
          <div>
            <h1>Bem-vindo à Escola Nova!</h1>
            <p>Total de alunos: {alunos.length}</p>
          </div>
        )}

        {pagina === 'alunos' && (
          <div>
            <h1>Alunos</h1>
            <input placeholder="Buscar aluno..." value={busca} onChange={e => setBusca(e.target.value)} style={{ padding: '10px', width: '300px', marginBottom: '20px' }} />
            {alunosFiltrados.map(a => (
              <div key={a.id} style={{ background: 'white', padding: '15px', marginBottom: '10px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                <span>{a.nome} - {a.turma} - Nota: {a.nota}</span>
                <div>
                  <button onClick={() => EditarAlunoPage(a)} style={{ background: '#f0a500', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', marginRight: '5px' }}>Editar</button>
                  <button onClick={() => excluir(a.id)} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>Excluir</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {pagina === 'cadastrar' && (
          <div>
            <h1>Cadastrar Aluno</h1>
            <input placeholder="Nome do aluno" value={nome} onChange={e => setNome(e.target.value)} style={{ display: 'block', padding: '10px', marginBottom: '10px', width: '300px' }} />
            <select value={turma} onChange={e => setTurma(e.target.value)} style={{ display: 'block', padding: '10px', marginBottom: '10px', width: '320px' }}>
              <option>3º A</option>
              <option>2º B</option>
              <option>1º A</option>
            </select>
            <button onClick={cadastrar} style={{ background: '#1e3a5f', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Cadastrar</button>
            <button onClick={Voltar} style={{ background: '#6b7280', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', marginLeft: '10px' }}>Voltar</button>
          </div>
        )}

        {pagina === 'editar' && (
          <div style={{ padding: '30px' }}>
            <h1 style={{ marginBottom: '20px', color: '#333' }}>Editar Aluno</h1>
            <form onSubmit={atualizarAluno}>
              <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px', maxWidth: '500px' }}>
                <label style={{ marginBottom: '8px', fontWeight: 'bold' }}>Nome:</label>
                <input value={nome} onChange={e => setNome(e.target.value)} style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '15px' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px', maxWidth: '500px' }}>
                <label style={{ marginBottom: '8px', fontWeight: 'bold' }}>Turma:</label>
                <select value={turma} onChange={e => setTurma(e.target.value)} style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '15px' }}>
                  <option>3º A</option>
                  <option>2º B</option>
                  <option>1º A</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px', maxWidth: '500px' }}>
                <label style={{ marginBottom: '8px', fontWeight: 'bold' }}>Nota:</label>
                <input type="number" value={nota} onChange={e => setNota(Number(e.target.value))} style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '15px' }} />
              </div>
              <button type="submit" style={{ padding: '12px 25px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Atualizar</button>
              <button type="button" onClick={Voltar} style={{ padding: '12px 25px', backgroundColor: '#6b7280', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginLeft: '10px' }}>Voltar</button>
            </form>
          </div>
        )}

        {pagina === 'turmas' && (
          <div>
            <h1>Turmas</h1>
            <p>3º A: {alunos.filter(a => a.turma === '3º A').length} alunos</p>
            <p>2º B: {alunos.filter(a => a.turma === '2º B').length} alunos</p>
            <p>1º A: {alunos.filter(a => a.turma === '1º A').length} alunos</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App