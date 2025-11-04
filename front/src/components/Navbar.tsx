const Navbar = () => {

  return (

    <nav className="absolute top-0 left-0 right-0 z-50 px-8 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-green-800">GreenRoots
          
        </div>
      </div>
    </nav>

  );
};

// ne pas oublier de faire une seconde nav, if connected deco + cart 
// if connecté rajouté logo profil (redirection vers page Profil) + button deco
// if deco, button connexion

export default Navbar;

