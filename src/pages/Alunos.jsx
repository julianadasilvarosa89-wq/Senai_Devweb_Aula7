import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'

function Alunos() {
  const [alunos, setAlunos] = useState([])

  useEffect(() => {
    async function buscar() {
      const { data } = await supabase.from('alunos').select('*')
      setAlunos(data || [])
    }
    buscar()
  }, [])

  return (
    <PaginaLayout>
      <h1>Alunos</h1>
      {alunos.map(a => (
        <div key={a.id} style={{ background: 'white', padding: '15px', marginBottom: '10px', borderRadius: '10px' }}>
          {a.nome} - {a.email}
        </div>
      ))}
    </PaginaLayout>
  )
}
export default Alunos