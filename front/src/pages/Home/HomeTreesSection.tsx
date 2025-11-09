const HomeTreesSection = () => {
  return (
    <section className="py-20 px-6 md:px-12">
      {/* Bloc 1 - Châtaignier */}
      <div className="grid md:grid-cols-2 gap-8 items-center mb-16 max-w-6xl mx-auto">
        {/* Texte Châtaignier */}
        <div className="order-2 md:order-1">
          <h2 className="text-2xl font-semibold mb-2">Châtaignier</h2>
          <p className="text-gray-600 mb-4">
            Arbre puissant aux larges feuilles vertes, ses fruits piquants
            cachent une douceur précieuse, et son bois raconte l’histoire des
            saisons.
          </p>
          <button className="bg-gradient-to-br from-green-700 to-green-950 text-white px-4 py-2 rounded hover:bg-green-800">
            Découvrir
          </button>
        </div>

        {/* Image Châtaignier */}
        <div className="order-1 md:order-2 rounded-lg w-full max-w-[400px] aspect-square md:ml-auto mx-auto md:mx-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1721830800850-378fe5b17394?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974"
            alt="Châtaignier"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Bloc 2 - Olivier */}
      <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
        {/* Image Olivier */}
        <div className="rounded-lg w-full max-w-[400px] aspect-square md:mr-auto mx-auto md:mx-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1596575323302-3aafd6e03316?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=400"
            alt="Châtaignier"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Texte Olivier */}
        <div className="order-1 md:order-2">
          <h2 className="text-2xl font-semibold mb-2">Épicea</h2>
          <p className="text-gray-600 mb-4">
            Arbre élancé au feuillage vert dense, dont les branches en cône
            portent des aiguilles et des cônes pendants, symbole de forêt et de
            bois résineux.
          </p>
          <button className="bg-gradient-to-br from-green-700 to-green-950 text-white px-4 py-2 rounded hover:bg-green-800">
            Découvrir
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeTreesSection;
