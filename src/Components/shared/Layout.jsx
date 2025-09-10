import Headers from './Headers'
import Footer from './Footer'

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background transition-colors duration-300">
      <Headers />
      <main id="main" className="flex-grow">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
