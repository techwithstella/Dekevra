import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
const whatsappLink =
"[https://wa.me/2348022927470?text=](https://wa.me/2348022927470?text=)" +
encodeURIComponent(
"Hello DE KEVRA GLOBAL NIGERIA LIMITED, I would like to make an enquiry."
);

return (
<a    href={whatsappLink}    target="\_blank"    rel="noopener noreferrer"    aria-label="Chat with us on WhatsApp"    className="fixed bottom-6 right-6 z-50 group flex items-center gap-3"  >
\<span className="bg-white text-[#003B70] text-xs font-medium px-4 py-2.5 rounded-lg shadow-md opacity-0 group-hover\:opacity-100 transition-opacity duration-200">
Chat with us
\</span>


  <span className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#20BA5A] hover:scale-105 transition-all duration-200">
    <MessageCircle size={26} />
  </span>
</a>


);
};

export default WhatsAppButton;
