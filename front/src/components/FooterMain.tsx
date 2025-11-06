import { Link } from "react-router";

type Props = {
  to: string;
  label: string;
  disabled?: boolean;
};

const NavLink = ({ to, label, disabled }: Props) => {
  if (disabled) {
    return <span className="text-gray-400 cursor-not-allowed">{label}</span>;
  }
  return (
    <Link to={to} className="hover:text-white transition">
      {label}
    </Link>
  );
};

const FooterMain = () => {
  return (
    <footer className="bg-gradient-to-br from-green-700 to-green-950 border-t border-gray-700 text-white/90">
      <div className="mx-auto px-4 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:items-start items-start text-sm">
        
        {/* Colonne 1 — Legal */}
        <div className="text-left order-2 sm:order-2">
          <h3 className="text-base font-semibold text-white mb-3">Legal</h3>
          <ul className="space-y-1.5">
            <li>
              <NavLink
                to="/mentions-legales"
                label="Mentions légales"
                disabled
              />
            </li>
            <li>
              <NavLink
                to="/politique-confidentialite"
                label="Politique de confidentialité"
                disabled
              />
            </li>
            <li>
              <NavLink
                to="/conditions-utilisation"
                label="Conditions d'utilisation"
                disabled
              />
            </li>
          </ul>
        </div>

        {/* Colonne 2 — Navigation */}
        <div className="text-left order-3 sm:order-3">
          <h3 className="text-base font-semibold text-white mb-3">
            Navigation
          </h3>
          <ul className="space-y-1.5">
            <li>
              <Link to="/" className="hover:text-white transition">
                Accueil
              </Link>
            </li>
            <li>
              <Link to="/auth/login" className="hover:text-white transition">
                Commencer l'aventure
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-white transition">
                Nos arbres
              </Link>
            </li>
          </ul>
        </div>

        {/* Colonne 3 — Qui nous sommes */}
        <div className="text-left order-4 sm:order-4">
          <h3 className="text-base font-semibold text-white mb-3">
            Qui nous sommes
          </h3>
          <ul className="space-y-1.5">
            <li>
              <NavLink to="/notre-histoire" label="Notre histoire" disabled />
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Bloc © GreenRoots */}
        <div className="text-center sm:self-end order-last sm:order-1 col-span-2 sm:col-span-1">
          <p className="text-white/75">
            © {new Date().getFullYear()} GreenRoots. <br /> Tous droits
            réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterMain;