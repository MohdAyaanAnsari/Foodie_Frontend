import { FaTwitter, FaFacebookF, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-20 border-t border-[var(--line)] px-4 pb-10 pt-10 text-white bg-black ">
      {/* Top Section: Three-column layout */}
      <div className="page-wrap grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
        <div>
          <p className="m-0 text-sm">Mon - Fri: 11am - 10pm</p>
          <p className="m-0 text-sm">Sat - Sun: 11am - 12am</p>
        </div>
        
        <div>
          <p className="m-0 text-sm">500 Terry Francine Street</p>
          <p className="m-0 text-sm">San Francisco, CA 94158</p>
        </div>

        <div>
          <p className="m-0 mb-2 font-bold text-white">Follow Us</p>
          <div className="flex justify-center gap-4 ">
            {/* Replace these with your actual icon components or SVGs */}
           <a href="https://twitter.com" aria-label="Twitter" className="hover:text-white transition">
              <FaTwitter size={20} />
            </a>
            <a href="https://facebook.com" aria-label="Facebook" className="hover:text-white transition">
              <FaFacebookF size={20} />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" className="hover:text-white transition">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section: Copyright */}
      <div className="mt-12 text-center text-xs">
        <p className="m-0">
          &copy; {year} by Melina. Powered and secured by Wix
        </p>
      </div>
    </footer>
  )
}