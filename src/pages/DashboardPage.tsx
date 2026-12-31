import { useNavigate } from 'react-router-dom';
import { supabase } from '../data/supabase';

export function DashboardPage() {
  const navigate = useNavigate();
  async function logout() {
    await supabase?.auth.signOut();
    navigate('/login');
  }
  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="/">⌂ <span>NIDO</span></a><button className="button-quiet" onClick={logout}>Cerrar sesión</button></header>
    <section className="welcome"><p className="eyebrow">FINANZAS COMPARTIDAS</p><h1>Un hogar, mejores decisiones.</h1><p>Tu espacio para organizar las finanzas en común.</p></section>
    <section className="balance-card"><p>RESUMEN DEL HOGAR</p><strong>¡Bienvenidos a NIDO!</strong><span>Cuando registres tus primeros movimientos, aquí verás el estado de tus finanzas.</span></section>
    <section className="empty-card"><div className="empty-icon">⌂</div><h2>Tu historia comienza aquí</h2><p>Estamos preparando tus herramientas para planificar, compartir y construir metas. No mostramos cifras ficticias ni saldos de ejemplo.</p></section>
    <nav className="bottom-nav" aria-label="Navegación principal"><span className="active">Inicio</span><span>Plan</span><span className="plus">+</span><span>Movimientos</span><span>Más</span></nav>
  </main>;
}
