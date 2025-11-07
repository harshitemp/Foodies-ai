import './Footer.css'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="footer-section">
            <h3 className="text-xl font-bold mb-4">FoodExpress</h3>
            <p className="text-gray-300">Delivering delicious food to your doorstep</p>
          </div>
          
          <div className="footer-section">
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#about" className="hover:text-white">About us</a></li>
              <li><a href="#team" className="hover:text-white">Team</a></li>
              <li><a href="#careers" className="hover:text-white">Careers</a></li>
              <li><a href="#blog" className="hover:text-white">Blog</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#help" className="hover:text-white">Help & Support</a></li>
              <li><a href="#partner" className="hover:text-white">Partner with us</a></li>
              <li><a href="#ride" className="hover:text-white">Ride with us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#terms" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#privacy" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#cookies" className="hover:text-white">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-300">
          <p>&copy; 2025 FoodExpress. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#facebook" className="hover:text-white">Facebook</a>
            <a href="#twitter" className="hover:text-white">Twitter</a>
            <a href="#instagram" className="hover:text-white">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer