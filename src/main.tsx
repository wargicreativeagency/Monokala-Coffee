import { createRoot } from 'react-dom/client'
import { InstagramLogo } from '@phosphor-icons/react/dist/csr/InstagramLogo'
import { MapPin } from '@phosphor-icons/react/dist/csr/MapPin'
import { TiktokLogo } from '@phosphor-icons/react/dist/csr/TiktokLogo'
import { WhatsappLogo } from '@phosphor-icons/react/dist/csr/WhatsappLogo'
import '@fontsource-variable/plus-jakarta-sans/wght.css'
import './styles.css'
import { links } from './links'
import wordmark from '../Image/monokala-wordmark.png'
import illustrationStrip from '../Image/monokala-illustrations.png'

const channels = [
  { title: 'Chat WhatsApp', href: links.whatsapp, Icon: WhatsappLogo },
  { title: 'Instagram', href: links.instagram, Icon: InstagramLogo },
  { title: 'TikTok', href: links.tiktok, Icon: TiktokLogo },
  { title: 'Buka Google Maps', href: links.maps, Icon: MapPin },
]

function App() {
  return (
    <div className="shell">
      <header>
        <h1 className="wordmark">
          <img src={wordmark} width="480" height="90" alt="Monokala Coffee" fetchPriority="high" />
        </h1>
        <p className="intro-copy">
          <strong>“Titik temu di setiap kala”</strong>
          <span>Mampir ke Monokala buat waktumu lebih bermakna.</span>
        </p>
        <img className="illustration-strip" src={illustrationStrip} width="700" height="105" alt="" />
      </header>

      <main>
        <nav aria-label="Tautan Monokala Coffee">
          <ul className="channel-list">
            {channels.map(({ title, href, Icon }) => (
              <li key={title}>
                <a className="channel" href={href} target="_blank" rel="noopener noreferrer">
                  <Icon size={24} aria-hidden="true" />
                  <span>{title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <footer className="site-footer">
        <p lang="en">Crafted in one name, exceptional by taste</p>
        <small>© {new Date().getFullYear()} Monokala Coffee</small>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
