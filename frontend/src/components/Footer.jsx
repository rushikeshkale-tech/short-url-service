import { Link2, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="footer-large">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Column */}
                    <div className="footer-brand">
                        <h3>
                            <div className="p-1 rounded-md bg-indigo-600 text-white flex items-center justify-center">
                                <Link2 size={20} />
                            </div>
                            ShortLink
                        </h3>
                        <p>
                            Transforming the way you share links. Secure, fast, and reliable URL shortening for everyone.
                        </p>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="footer-heading">Product</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">Features</a>
                            <a href="#" className="footer-link">Pricing</a>
                            <a href="#" className="footer-link">Analytics</a>
                            <a href="#" className="footer-link">API</a>
                        </div>
                    </div>

                    {/* Resources Links */}
                    <div>
                        <h4 className="footer-heading">Resources</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">Blog</a>
                            <a href="#" className="footer-link">Documentation</a>
                            <a href="#" className="footer-link">Community</a>
                            <a href="#" className="footer-link">Help Center</a>
                        </div>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h4 className="footer-heading">Legal</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">Privacy Policy</a>
                            <a href="#" className="footer-link">Terms of Service</a>
                            <a href="#" className="footer-link">Cookie Policy</a>
                            <a href="#" className="footer-link">Security</a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div>
                        &copy; {new Date().getFullYear()} ShortLink Inc. All rights reserved.
                    </div>
                    <div className="social-links">
                        <Github className="social-icon" />
                        <Twitter className="social-icon" />
                        <Linkedin className="social-icon" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
