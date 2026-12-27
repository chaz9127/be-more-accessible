import Nav from '../components/Nav'
import AccessibilityToolbar from '../components/AccessibilityToolbar'
import Footer from '../components/Footer'

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:outline-2 focus:outline-accent"
      >
        Skip to Main Content
      </a>
      <AccessibilityToolbar />
      <div className="mx-auto w-11/12 max-w-300 px-2 font-bold">
        <Nav />
        <main id="main">{children}</main>
      </div>
      <Footer />
    </div>
  )
}

export default Layout
