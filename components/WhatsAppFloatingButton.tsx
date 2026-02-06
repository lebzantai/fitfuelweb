import { siteConfig } from '@/content/site';
import { generateWhatsAppLink } from '@/lib/utils';

const WhatsAppFloatingButton = () => {
  return (
    <a
      href={generateWhatsAppLink(siteConfig.messages.default, siteConfig.contact.whatsapp)}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-ember-500 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-black shadow-lg hover:bg-ember-400"
      aria-label="Chat on WhatsApp"
    >
      WhatsApp
    </a>
  );
};

export default WhatsAppFloatingButton;
