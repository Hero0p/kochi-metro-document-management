function LandingPage() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center text-center text-white">
      <h1 className="text-4xl font-bold sm:text-6xl">Welcome to Smart <br></br>Document Intelligence</h1>
      <p className="mt-4 text-lg text-gray-400">From engineering drawings to regulatory directives, from vendor invoices to safety bulletins, <br></br>
        Our AI-powered solution condenses, contextualizes, and routes critical updates so you can focus on what matters!!<br></br> 
        safe, reliable, passenger-centric transit.</p>

      <button
        className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-lg font-medium text-white 
                   hover:bg-blue-700 transition-colors"
      >
        Get Started
      </button>                                                             
    </div>
  )
}

export default LandingPage
