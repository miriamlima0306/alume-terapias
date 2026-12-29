import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout, SiteLayout } from './components/Layout'
import { useApp } from './context/AppContext'
import Home from './pages/site/Home'
import Planos from './pages/site/Planos'
import Profissionais from './pages/site/Profissionais'
import { Privacidade, Termos } from './pages/site/Legal'
import { Cadastro, Entrar } from './pages/app/Auth'
import { BuscarProfissionais, MeuPerfil, MinhasGuias } from './pages/app/Paciente'
import { Credenciamento, GuiasRecebidas } from './pages/app/Profissional'
import Admin from './pages/app/Admin'

function InicioApp() {
  const { usuario } = useApp()
  if (!usuario) return null
  if (usuario.papel === 'admin') return <Admin />
  if (usuario.papel === 'profissional') return <GuiasRecebidas />
  return <MeuPerfil />
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="planos" element={<Planos />} />
        <Route path="profissionais" element={<Profissionais />} />
        <Route path="termos" element={<Termos />} />
        <Route path="privacidade" element={<Privacidade />} />
        <Route path="entrar" element={<Entrar />} />
        <Route path="cadastro" element={<Cadastro />} />
        <Route path="app" element={<AppLayout />}>
          <Route index element={<InicioApp />} />
          <Route path="buscar" element={<BuscarProfissionais />} />
          <Route path="guias" element={<MinhasGuias />} />
          <Route path="credenciamento" element={<Credenciamento />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
