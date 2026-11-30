export const WHATSAPP_NUMBER = '201009890872';

export const sendBookingToWhatsApp = ({
    experience, ownerName, lang, currency,
    customer,            // { name, phone, email, notes }
    startDate, endDate, startTime, endTime, hours, days,
    guests, hasChildren, services,   // services: [{ name, price }]
    baseTotal, servicesTotal, serviceFee, total,
    payment              // { method, status, reference }
}) => {
    const fmt = d => d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });

    const lines = [
        'السلام عليكم، حجز جديد',
        '',
        'بيانات العميل',
        `الاسم: ${customer.name}`,
        `التليفون: ${customer.phone}`,
        customer.email ? `الإيميل: ${customer.email}` : null,
        customer.notes ? `ملاحظات: ${customer.notes}` : null,
        '',
        'الرحلة',
        `اسم الرحلة: ${experience.title[lang]}`,
        `المالك: ${ownerName}`,
        `رقم الرحلة: ${experience.id}`,
        '',
        'الحجز',
        `من: ${fmt(startDate)}${startTime ? ` - ${startTime}` : ''}`,
        endDate && endDate.getTime() !== startDate.getTime() ? `إلى: ${fmt(endDate)}` : null,
        endTime ? `وقت الانتهاء: ${endTime} (${hours} ساعة)` : null,
        days > 1 ? `عدد الأيام: ${days}` : null,
        `عدد الضيوف: ${guests}`,
        `أطفال: ${hasChildren ? 'نعم' : 'لا'}`,
        '',
        'الخدمات الإضافية',
        services.length
            ? services.map(s => `   • ${s.name}: ${s.price.toLocaleString()} ${currency}`).join('\n')
            : '   لا يوجد',
        '',
        'الحساب',
        `السعر الأساسي: ${baseTotal.toLocaleString()} ${currency}`,
        servicesTotal > 0 ? `الخدمات: ${servicesTotal.toLocaleString()} ${currency}` : null,
        `رسوم الخدمة: ${serviceFee.toLocaleString()} ${currency}`,
        `الإجمالي: ${total.toLocaleString()} ${currency}`,
        '',
        'الدفع',
        `الطريقة: ${payment.method}`,
        `الحالة: ${payment.status}`,
        payment.reference ? `رقم العملية: ${payment.reference}` : null
    ];

    const message = lines.filter(Boolean).join('\n');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};