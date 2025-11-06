import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Trash2, Loader2, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CheckoutPage: React.FC = () => {
  const { items, removeItem, clearCart, getItemCount } = useCart();
  const { language, dir } = useLanguage();
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const total = items.reduce((sum, item) => sum + item.story.price, 0);

  const content = {
    en: {
      title: "Checkout",
      yourOrder: "Your Order",
      emptyCart: "Your cart is empty.",
      explore: "Explore Stories",
      total: "Total",
      customerInfo: "Customer Information",
      nameLabel: "Full Name",
      phoneLabel: "Phone Number",
      payButton: "Place Order",
      submitting: "Placing Order...",
      submissionError: "Failed to submit order. Please check your connection and try again.",
    },
    ar: {
      title: "الدفع",
      yourOrder: "طلبك",
      emptyCart: "سلة التسوق فارغة.",
      explore: "اكتشف القصص",
      total: "المجموع",
      customerInfo: "معلومات العميل",
      nameLabel: "الاسم الكامل",
      phoneLabel: "رقم الهاتف",
      payButton: "إتمام الطلب",
      submitting: "جاري إرسال الطلب...",
      submissionError: "فشل إرسال الطلب. يرجى التحقق من اتصالك والمحاولة مرة أخرى.",
    }
  };

  const currentContent = content[language];
  
  const dataURLtoBlob = (dataurl: string): Blob | null => {
    if (!dataurl) return null;
    const arr = dataurl.split(',');
    if (arr.length < 2) return null;
    const mimeMatch = arr[0].match(/:(.*?);/);
    if (!mimeMatch) return null;
    const mime = mimeMatch[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || items.length === 0) return;

    setIsSubmitting(true);
    setError('');

    const webhookUrl = 'https://airoots.dev/webhook/02dbf5c9-3b62-4032-89f1-417e49f3fffc';
    const formData = new FormData();
    
    // Hardcode action
    formData.append('action', 'create_order');

    // Append top-level customer info with the required field names
    formData.append('clientName', customerName);
    formData.append('clientPhone', customerPhone);
    
    // Send details for the first item, as per the desired format.
    if (items.length > 0) {
        const firstItem = items[0];
        const p = firstItem.personalization;
        const s = firstItem.story;

        formData.append('bookId', s.id);
        formData.append('storyName', s.title); // Use English title for consistency
        formData.append('price', String(s.price));
        formData.append('character', p.childName);
        formData.append('childName', p.childName);
        formData.append('childAge', String(p.childAge));
        formData.append('childGender', p.childGender);
        formData.append('dedication', p.dedication || '');
        formData.append('heroChoice', p.heroChoice || '');
        // Map dedication to specialNotes as well, as it's in the target schema
        formData.append('specialNotes', p.dedication || '');

        // Find the first item with a photo and attach it with the key 'photo'
        const itemWithPhoto = items.find(item => item.personalization.photoPreviewUrl);
        if (itemWithPhoto) {
            const photoBlob = dataURLtoBlob(itemWithPhoto.personalization.photoPreviewUrl!);
            if (photoBlob) {
                formData.append('photo', photoBlob, `child-photo-${itemWithPhoto.id}.jpg`);
            }
        }
    }

    try {
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: formData,
      });

      clearCart();
      sessionStorage.clear();
      navigate('/success');

    } catch (err) {
      console.error("Submission failed:", err);
      setError(currentContent.submissionError);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (getItemCount() === 0) {
      return (
          <div className="text-center bg-white/30 dark:bg-black/20 backdrop-blur-xl p-10 rounded-2xl text-white animate-fade-in-up">
              <h1 className="text-3xl font-bold mb-4">{currentContent.emptyCart}</h1>
              <Link to="/stories" className="inline-block px-6 py-3 bg-gradient-to-r from-secondary-500 to-primary-600 text-white font-bold rounded-full hover:-translate-y-1 transition-transform">
                  {currentContent.explore}
              </Link>
          </div>
      );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up" dir={dir}>
      <h1 className="text-4xl md:text-5xl font-black text-white text-center mb-10">{currentContent.title}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/30 dark:bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-4">{currentContent.yourOrder}</h2>
            <div className="space-y-4">
                {items.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-white">
                       <div className="flex items-center gap-4">
                            <img src={item.story.imageUrl} alt={item.story.title} className="w-16 h-16 rounded-md object-cover"/>
                            <div>
                                <p className="font-semibold">{language === 'ar' ? item.story.title_ar : item.story.title}</p>
                                <p className="text-sm text-gray-300">{item.personalization.childName}</p>
                            </div>
                       </div>
                       <div className="flex items-center gap-4">
                            <p className="font-semibold">{item.story.price} KD</p>
                            <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-500 transition-colors"><Trash2 size={20}/></button>
                       </div>
                    </div>
                ))}
            </div>
            <hr className="my-4 border-white/20" />
            <div className="flex justify-between text-white text-xl font-bold">
                <span>{currentContent.total}</span>
                <span>{total} KD</span>
            </div>
        </div>

        <div className="bg-white/30 dark:bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-4">{currentContent.customerInfo}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="customerName" className="block text-white mb-1">{currentContent.nameLabel}</label>
                    <input type="text" id="customerName" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full bg-white/50 dark:bg-gray-800/50 text-white placeholder-gray-300 border border-white/30 rounded-lg p-2 focus:ring-2 focus:ring-secondary transition" required />
                </div>
                <div>
                    <label htmlFor="customerPhone" className="block text-white mb-1">{currentContent.phoneLabel}</label>
                    <input type="tel" id="customerPhone" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="w-full bg-white/50 dark:bg-gray-800/50 text-white placeholder-gray-300 border border-white/30 rounded-lg p-2 focus:ring-2 focus:ring-secondary transition" required />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-3 mt-4 px-6 py-3 bg-gradient-to-r from-secondary-500 to-primary-600 text-white text-lg font-bold rounded-full shadow-lg hover:-translate-y-1 transition-transform duration-300 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed">
                    {isSubmitting ? <Loader2 className="animate-spin"/> : <CreditCard/>}
                    {isSubmitting ? currentContent.submitting : currentContent.payButton}
                </button>
                {error && <p className="text-red-400 text-center mt-2">{error}</p>}
            </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;