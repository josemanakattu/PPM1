import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#111113]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-500 font-bold tracking-widest uppercase text-xs mb-3"
          >
            Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
          >
            Ready to achieve ISO Certification?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400"
          >
            Contact our expert consultants today for a free assessment and customized proposal for your organization.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="bg-black rounded-2xl p-8 border border-white/5">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#111113] rounded-xl flex items-center justify-center shrink-0 shadow-sm border border-white/5">
                    <MapPin className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">Our Office</h4>
                    <p className="text-gray-400 text-sm">Office no 04, 2nd Floor<br/>Al Emadi Building, D ring road<br/>Doha | Qatar</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#111113] rounded-xl flex items-center justify-center shrink-0 shadow-sm border border-white/5">
                    <Phone className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">Phone</h4>
                    <a href="tel:+97430066220" className="text-gray-400 text-sm hover:text-amber-500 transition-colors">+974 3006 6220</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#111113] rounded-xl flex items-center justify-center shrink-0 shadow-sm border border-white/5">
                    <Mail className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">Email</h4>
                    <a href="mailto:operations@premierplus.qa" className="text-gray-400 text-sm hover:text-amber-500 transition-colors block">operations@premierplus.qa</a>
                    <a href="mailto:sales@premierplus.qa" className="text-gray-400 text-sm hover:text-amber-500 transition-colors block mt-1">sales@premierplus.qa</a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <form className="bg-black rounded-2xl p-8 border border-white/5 shadow-xl shadow-black">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#111113] text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#111113] text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#111113] text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                    placeholder="Your Company LLC"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">Service Required</label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#111113] text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  >
                    <option value="">Select a standard...</option>
                    <option value="iso-9001">ISO 9001 (Quality)</option>
                    <option value="iso-14001">ISO 14001 (Environmental)</option>
                    <option value="iso-45001">ISO 45001 (Health & Safety)</option>
                    <option value="iso-27001">ISO 27001 (Information Security)</option>
                    <option value="iso-22000">ISO 22000 (Food Safety)</option>
                    <option value="other">Other / Multiple</option>
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#111113] text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all resize-none"
                  placeholder="How can we help your organization?"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 text-black uppercase tracking-widest text-sm rounded-lg font-bold hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/10"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
