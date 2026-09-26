import { Download, Monitor, ShieldCheck, Image as ImageIcon, Building2, Github } from 'lucide-react'
import Layout from '../components/Layout'

const ACCENT = '#7c3aed'
const RELEASES_URL = 'https://github.com/Guebly/tools/releases/latest'
const REPO_URL = 'https://github.com/Guebly/tools/tree/main/apps/watermark-desktop'

export default function Watermark() {
  return (
    <Layout toolName="Guebly Watermark">
      <div className="max-w-2xl mx-auto px-5 py-7">
        <div className="flex items-center gap-3 mb-1.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${ACCENT}1f` }}>
            <ImageIcon size={18} color={ACCENT} />
          </div>
          <h1 className="text-lg font-black" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>Guebly Watermark</h1>
        </div>
        <p className="text-xs mb-6" style={{ color: 'var(--text2)' }}>
          Marca d'água em imagens e vídeos — aplicativo de desktop pra Windows, processa tudo
          localmente. Diferente das outras ferramentas daqui (que rodam direto no navegador),
          esta é um <code style={{ color: ACCENT }}>.exe</code> — por isso o botão abaixo baixa
          o instalador em vez de abrir uma tela.
        </p>

        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full rounded-2xl px-4 py-3.5 mb-3 font-bold text-sm transition-opacity hover:opacity-90"
          style={{ background: ACCENT, color: '#fff' }}
        >
          <Download size={16} /> Baixar GueblyWatermark.exe (Windows)
        </a>

        <div className="rounded-2xl p-4 mb-6 flex items-start gap-3" style={{ border: '1px solid var(--border)', background: 'var(--bg2)' }}>
          <ShieldCheck size={16} color={ACCENT} className="flex-shrink-0 mt-0.5" />
          <p className="text-xs" style={{ color: 'var(--text2)' }}>
            Nenhum arquivo sai do seu computador — processamento 100% local (Python + FFmpeg
            embutidos no instalador, ~66&nbsp;MB). Código aberto, licença MIT.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
          <div className="rounded-xl p-3.5" style={{ border: '1px solid var(--border)' }}>
            <div className="flex items-center gap-2 mb-1">
              <ImageIcon size={14} color={ACCENT} />
              <span className="text-[13px] font-bold" style={{ color: 'var(--text)' }}>Ferramenta livre</span>
            </div>
            <p className="text-[11px]" style={{ color: 'var(--text2)' }}>
              Marca d'água com sua própria logo (upload) ou texto, em várias imagens e vídeos de uma vez.
            </p>
          </div>
          <div className="rounded-xl p-3.5" style={{ border: '1px solid var(--border)' }}>
            <div className="flex items-center gap-2 mb-1">
              <Building2 size={14} color={ACCENT} />
              <span className="text-[13px] font-bold" style={{ color: 'var(--text)' }}>Marcas Guebly</span>
            </div>
            <p className="text-[11px]" style={{ color: 'var(--text2)' }}>
              Escolhe a empresa do grupo e aplica a logo oficial dela já configurada — uso interno do time.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--text2)' }}>
          <Monitor size={12} />
          <span>Windows 10/11 · janela nativa (pywebview), sem instalar Python à parte</span>
        </div>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 mt-2 text-[11px] hover:opacity-80"
          style={{ color: 'var(--text2)' }}
        >
          <Github size={12} /> Código-fonte
        </a>
      </div>
    </Layout>
  )
}
