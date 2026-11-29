import { NavLink } from 'react-router-dom'

const navLinks = [
  { label: 'About', to: '/' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

function MyNavBar() {
  return (
    <header className="sticky top-4 z-50 flex justify-center px-4">
      <nav className="flex items-center gap-2 sm:gap-3 rounded-full border border-white/10 bg-[#090D16]/70 px-3 sm:px-4 py-2 backdrop-blur-md shadow-lg">
        <ul className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `inline-block rounded-full px-3 py-1.5 select-none transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/25 ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-[#A3E635]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <a
          href="/Cv_Wassim_Abdelli.pdf"
          download
          className="ml-1 inline-flex items-center gap-1 rounded-full bg-[#A3E635] px-4 py-1.5 text-xs sm:text-sm font-semibold text-slate-950 select-none transition-all duration-200 hover:bg-lime-300 hover:shadow-[0_0_20px_rgba(163,230,53,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
        >
          CV ↓
        </a>
      </nav>
    </header>
  )
}

export default MyNavBar
